// Asset: heavy_pipe_wrench_weapon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z jaw)
// 5-Layer Chunky Vinyl-Chibi Pipe Wrench with Prismatic Sliding Jaw & Optional Arc Shock-Coil

export const meta = {
    id: 'heavy_pipe_wrench_weapon',
    name: 'Heavy Pipe Wrench Weapon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'adjustable_jaw', 'energy_core'],
    sceneTags: ['weapon', 'wrench', 'melee', 'industrial', 'mechanic', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.08 },
        jawSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasShockCoil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Overcharged Pipe Wrench',
            values: { rarity: 'epic', accentColor: '', shaftLength: 0.78, jawSize: 1.0, hasShockCoil: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Workshop Utility Wrench',
            values: { rarity: 'common', accentColor: '', shaftLength: 0.58, jawSize: 0.85, hasShockCoil: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Breaker Wrench',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.98, jawSize: 1.25, hasShockCoil: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arc-Welder Nightshift',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.82, jawSize: 1.05, hasShockCoil: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Foundry Crusher',
            values: { rarity: 'rare', accentColor: '#FF9E2C', shaftLength: 0.72, jawSize: 1.2, hasShockCoil: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_welding_torch', 'scrap_metal_buckler', 'mechanic_tool_backpack', 'reinforced_toolbox_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.98, 0.78);
    const jawSize = clamp(options.jawSize, 0.8, 1.25, 1.0);
    const hasShockCoil = options.hasShockCoil !== undefined ? Boolean(options.hasShockCoil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, jawSize, hasShockCoil, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { body: '#B84A39', steel: '#A8B4C0', iron: '#3A414A', brass: '#B68F4C', grip: '#3A3E45', strap: '#5A3A22', glow: '#FF9E2C' },
        rare: { body: '#2F6FD6', steel: '#BAC6D4', iron: '#323A46', brass: '#C89B46', grip: '#2E333B', strap: '#4E3624', glow: '#38BDF8' },
        epic: { body: '#C93B4B', steel: '#C2CEDB', iron: '#2C313A', brass: '#D4A24C', grip: '#2C3038', strap: '#5A3A22', glow: '#FF9E2C' },
        legendary: { body: '#D48A28', steel: '#DCE4EC', iron: '#252A33', brass: '#E2B454', grip: '#3B2820', strap: '#7A2834', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.027 * S,
        shaftLen: shaftLength * S,
        shaftThickX: 0.056 * S,
        shaftDepthBot: 0.068 * S,
        shaftDepthTop: 0.098 * S,
        collarW: 0.135 * S,
        collarH: 0.052 * S,
        collarThickX: 0.082 * S,
        headThickX: 0.088 * S * jawSize,
        headH: 0.205 * S * jawSize,
        headDepthFwd: 0.125 * S * jawSize,
        headDepthBack: 0.105 * S * jawSize,
        jawThickX: 0.064 * S * jawSize,
        jawReachZ: 0.215 * S * jawSize,
        jawSlideStroke: 0.072 * S * jawSize,
        jawRestOpen: 0.024 * S * jawSize,
        rNut: 0.036 * S * jawSize,
        rBolt: 0.011 * S,
        hasShockCoil: hasShockCoil ? 1 : 0
    });

    const matBody = makeMat('mat_wrench_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wrench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wrench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_wrench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wrench_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_wrench_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_wrench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrench_body) matByName.mat_wrench_body.color.set(p.body);
        if (matByName.mat_wrench_steel) matByName.mat_wrench_steel.color.set(p.steel);
        if (matByName.mat_wrench_brass) matByName.mat_wrench_brass.color.set(p.brass);
        if (matByName.mat_wrench_strap) matByName.mat_wrench_strap.color.set(p.strap);
        if (matByName.mat_wrench_glow) {
            matByName.mat_wrench_glow.color.set(g);
            setDayEmissive(matByName.mat_wrench_glow, g, 0.35);
            setNightEmissive(matByName.mat_wrench_glow, g, 1.45);
        }
    });

    // Layer 1: Ergonomic Grip & Lanyard Loop (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('wrench_pommel_ring', pommelRingGeo, matBrass));
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('wrench_lanyard_strap', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.012 * S], [0.010 * S, -0.125 * S, -0.020 * S]
    ], [0.014 * S, 0.018 * S, 0.010 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: lanyardPivot, profile: 'strap', aspect: 0.32
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Layer 2: Knuckle Collar & Tapered I-Beam Shaft
    const collarY = gripRes.topY + 0.020 * S;
    const hwCollar = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwCollar, -0.020 * S], [hwCollar, -0.020 * S], [hwCollar * 0.88, 0.026 * S],
        [hwCollar * 0.52, 0.036 * S], [-hwCollar * 0.52, 0.036 * S], [-hwCollar * 0.88, 0.026 * S]
    ], L.collarThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('wrench_knuckle_collar', collarGeo, matIron));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const shaftBotY = collarY + 0.016 * S;
    const shaftTopY = shaftBotY + L.shaftLen * 0.62;
    const shaftH = shaftTopY - shaftBotY;
    const dBot = L.shaftDepthBot * 0.5;
    const dTop = L.shaftDepthTop * 0.5;
    const shaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-dBot, 0], [dBot, 0], [dTop * 0.96, shaftH * 0.65], [dTop, shaftH],
        [-dTop, shaftH], [-dTop * 0.92, shaftH * 0.65]
    ], L.shaftThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const shaftMesh = markNamedPart(makeMesh('wrench_ibeam_shaft', shaftGeo, matBody));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const recessH = shaftH * 0.72;
    const recessD = L.shaftDepthBot * 0.62;
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.016 * S, recessH, recessD, 0.012 * S, 0.010 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`shaft_ibeam_channel_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matIron);
        fuller.position.set(sx * (L.shaftThickX * 0.5 + 0.004 * S), shaftBotY + shaftH * 0.48, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, frac] of [0.16, 0.82].entries()) {
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`shaft_hex_bolt_${idx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.shaftThickX * 0.5 + 0.006 * S), shaftBotY + shaftH * frac, 0);
            animGroup.add(bolt);
        }
    }

    // Layer 3: Heavy Cast Head Carriage & Rear Hammer Boss
    const headBaseY = shaftTopY - 0.022 * S;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.headDepthBack * 0.56, 0],
        [L.headDepthFwd * 0.55, 0],
        [L.headDepthFwd, L.headH * 0.34],
        [L.headDepthFwd * 0.92, L.headH * 0.78],
        [L.headDepthFwd * 0.32, L.headH],
        [-L.headDepthBack * 0.42, L.headH * 0.96],
        [-L.headDepthBack, L.headH * 0.68],
        [-L.headDepthBack * 0.94, L.headH * 0.24]
    ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const headMesh = markNamedPart(makeMesh('wrench_head_housing', headGeo, matBody));
    headMesh.position.set(0, headBaseY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const hammerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.88, L.headH * 0.44, 0.068 * S * jawSize, 0.012 * S, 2, 2.4
    ), 0.15);
    const hammerBoss = markNamedPart(makeMesh('wrench_rear_hammer_boss', hammerGeo, matSteel));
    hammerBoss.position.set(0, headBaseY + L.headH * 0.48, -L.headDepthBack - 0.016 * S * jawSize);
    animGroup.add(hammerBoss);
    hammerGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const [bIdx, bPos] of [
            [L.headH * 0.24, L.headDepthFwd * 0.46],
            [L.headH * 0.72, -L.headDepthBack * 0.46]
        ].entries()) {
            const hBolt = makeMesh(`head_cheek_bolt_${bIdx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            hBolt.position.set(sx * (L.headThickX * 0.5 + 0.006 * S), headBaseY + bPos[0], bPos[1]);
            animGroup.add(hBolt);
        }
    }
    boltGeo.dispose();

    // Industrial 512x256 Cheek Decal (Hazard Stripes + Serial Badge)
    const decalMat = makeCanvasDecal('mat_wrench_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x - 24, 52);
            ctx2d.lineTo(x - 46, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F3F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HD-480', w * 0.5, h * 0.56, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TORQUE MAX', w * 0.5, h * 0.82, w - 48);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    mountSurfaceDecal('wrench_badge_l', headMesh, decalMat, [0.115 * S * jawSize, 0.058 * S * jawSize], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.008 * S], parent: animGroup
    });
    mountSurfaceDecal('wrench_badge_r', headMesh, decalMat, [0.115 * S * jawSize, 0.058 * S * jawSize], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.008 * S], parent: animGroup
    });

    // Fixed Lower Heel Jaw + Serrated Teeth
    const lowerJawY = headBaseY + L.headH * 0.56;
    const lowerJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.headDepthFwd * 0.24, -0.036 * S * jawSize],
        [L.jawReachZ * 0.86, -0.022 * S * jawSize],
        [L.jawReachZ * 0.94, 0.018 * S * jawSize],
        [L.jawReachZ * 0.82, 0.038 * S * jawSize],
        [L.headDepthFwd * 0.18, 0.036 * S * jawSize]
    ], L.jawThickX * 0.94, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const lowerJawMesh = markNamedPart(makeMesh('wrench_lower_heel_jaw', lowerJawGeo, matSteel));
    lowerJawMesh.position.set(0, lowerJawY, 0);
    animGroup.add(lowerJawMesh);
    lowerJawGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S * jawSize, 0], [0.010 * S * jawSize, 0], [0.004 * S * jawSize, 0.016 * S * jawSize]
    ], L.jawThickX * 0.78, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.16);
    for (let i = 0; i < 4; i++) {
        const tz = L.headDepthFwd * 0.44 + i * (0.028 * S * jawSize);
        const tooth = makeMesh(`lower_jaw_tooth_${i}`, toothGeo, matIron);
        tooth.position.set(0, lowerJawY + 0.032 * S * jawSize, tz);
        animGroup.add(tooth);
    }

    // Knurled Rotary Adjuster Nut
    const nutY = headBaseY + L.headH * 0.36;
    const nutPivot = markNamedPart(mountPivotAtLocal('knurl_nut_pivot', animGroup, [0, nutY, 0.010 * S * jawSize], {
        role: 'adjuster_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const nutCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S * jawSize], [L.rNut * 0.86, -0.026 * S * jawSize],
        [L.rNut, -0.016 * S * jawSize], [L.rNut, 0.016 * S * jawSize],
        [L.rNut * 0.86, 0.026 * S * jawSize], [0, 0.026 * S * jawSize]
    ], 16), 0.14);
    nutPivot.add(makeMesh('wrench_knurl_nut_core', nutCoreGeo, matBrass));
    nutCoreGeo.dispose();

    const cogPts = makeCogPoints(12, L.rNut * 1.16, L.rNut * 0.94, 0.45);
    const nutCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.036 * S * jawSize, 0.004 * S, {
        axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 2
    }), 0.15);
    nutPivot.add(makeMesh('wrench_knurl_nut_teeth', nutCogGeo, matBrass));
    nutCogGeo.dispose();

    // Articulated Upper Hook Jaw (Prismatic Slide along +Y)
    const jawBaseY = headBaseY + L.headH * 0.82;
    const jawSlidePivot = markNamedPart(mountPivotAtLocal('jaw_slide_pivot', animGroup, [0, jawBaseY, 0], {
        role: 'jaw_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.jawSlideStroke] }, defaultOpenRatio: 0.33
    }));
    const jawHost = makeOffsetGroup(jawSlidePivot, 'jaw_slide_offset', [0, 0, 0], [0, L.jawRestOpen, 0]);

    const shankLen = L.headH * 0.96;
    const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -shankLen], [0.022 * S * jawSize, -shankLen],
        [0.026 * S * jawSize, -shankLen * 0.88], [0.022 * S * jawSize, -shankLen * 0.76],
        [0.026 * S * jawSize, -shankLen * 0.64], [0.022 * S * jawSize, -shankLen * 0.52],
        [0.026 * S * jawSize, -shankLen * 0.40], [0.022 * S * jawSize, -shankLen * 0.28],
        [0.026 * S * jawSize, -shankLen * 0.16], [0.026 * S * jawSize, 0.055 * S * jawSize],
        [0, 0.055 * S * jawSize]
    ], 14), 0.14);
    const shankMesh = makeMesh('upper_jaw_threaded_shank', shankGeo, matIron);
    shankMesh.position.set(0, 0, 0.010 * S * jawSize);
    jawHost.add(shankMesh);
    shankGeo.dispose();

    const hookTopY = 0.145 * S * jawSize;
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S * jawSize, 0.010 * S * jawSize],
        [0.048 * S * jawSize, 0.010 * S * jawSize],
        [0.058 * S * jawSize, 0.052 * S * jawSize],
        [L.jawReachZ, 0.052 * S * jawSize],
        [L.jawReachZ * 1.04, 0.095 * S * jawSize],
        [L.jawReachZ * 0.88, hookTopY * 0.92],
        [L.jawReachZ * 0.30, hookTopY],
        [-0.052 * S * jawSize, hookTopY * 0.86],
        [-0.068 * S * jawSize, 0.068 * S * jawSize]
    ], L.jawThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const hookMesh = markNamedPart(makeMesh('wrench_upper_hook_jaw', hookGeo, matSteel));
    jawHost.add(hookMesh);
    hookGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.jawThickX * 0.82, 0.032 * S * jawSize, L.jawReachZ * 0.62, 0.008 * S, 2, 2.4
    ), 0.15);
    const crownCap = makeMesh('upper_jaw_crown_cap', crownCapGeo, matIron);
    crownCap.position.set(0, hookTopY + 0.004 * S * jawSize, L.jawReachZ * 0.34);
    jawHost.add(crownCap);
    crownCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const tz = 0.068 * S * jawSize + i * (0.032 * S * jawSize);
        const uTooth = makeMesh(`upper_jaw_tooth_${i}`, toothGeo, matIron);
        uTooth.rotation.x = Math.PI;
        uTooth.position.set(0, 0.056 * S * jawSize, tz);
        jawHost.add(uTooth);
    }
    toothGeo.dispose();

    // Layer 5: Optional Asymmetric Arc Shock-Coil & Energy Core
    if (hasShockCoil) {
        const packY = shaftBotY + shaftH * 0.72;
        const packZ = -L.shaftDepthTop * 0.56;
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.shaftThickX * 1.18, 0.115 * S, 0.056 * S, 0.010 * S, 2, 2.5
        ), 0.14);
        const packMesh = markNamedPart(makeMesh('shock_capacitor_pack', packGeo, matIron));
        packMesh.position.set(0.008 * S, packY, packZ);
        animGroup.add(packMesh);
        packGeo.dispose();

        for (const sy of [-0.032 * S, 0.032 * S]) {
            const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.shaftThickX * 1.28, 0.016 * S, L.shaftDepthTop * 1.18, 0.005 * S, 2, 2.4
            ), 0.12);
            const strap = makeMesh(`capacitor_clamp_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matBrass);
            strap.position.set(0.004 * S, packY + sy, -0.010 * S);
            animGroup.add(strap);
            strapGeo.dispose();
        }

        const conduitGeo = makeTaperedTube([
            [0.018 * S, packY + 0.048 * S, packZ],
            [L.headThickX * 0.54, headBaseY + L.headH * 0.25, -L.headDepthBack * 0.55],
            [L.headThickX * 0.58, headBaseY + L.headH * 0.62, -L.headDepthBack * 0.12],
            [L.headThickX * 0.44, headBaseY + L.headH * 0.86, 0.015 * S]
        ], [0.010 * S, 0.011 * S, 0.011 * S, 0.009 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('shock_copper_conduit', conduitGeo, matBrass)));
        conduitGeo.dispose();

        const corePos = [L.headThickX * 0.54, headBaseY + L.headH * 0.54, -L.headDepthBack * 0.16];
        const cageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.088 * S, 0.058 * S, 0.010 * S, 2, 2.4), 0.14);
        const cage = makeMesh('shock_core_cage', cageGeo, matIron);
        cage.position.set(corePos[0] - 0.010 * S, corePos[1], corePos[2]);
        animGroup.add(cage);
        cageGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        corePivot.add(makeMesh('shock_core_crystal', crystalGeo, matGlow, false));
        crystalGeo.dispose();

        const elecGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S],
            [0.007 * S, 0.018 * S], [0.011 * S, 0.026 * S],
            [0.005 * S, 0.042 * S], [0, 0.046 * S]
        ], 10), 0.14);
        for (const sx of [-1, 1]) {
            const elec = makeMesh(`arc_electrode_${sx > 0 ? 'l' : 'r'}`, elecGeo, matBrass);
            elec.rotation.x = Math.PI * 0.42;
            elec.position.set(sx * (L.jawThickX * 0.54), lowerJawY + 0.014 * S, L.headDepthFwd * 0.52);
            animGroup.add(elec);
        }
        elecGeo.dispose();
    }

    const tipY = jawBaseY + L.jawRestOpen + hookTopY + 0.020 * S * jawSize;

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, L.jawReachZ * 0.42], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}