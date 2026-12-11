// Asset: iron_grappling_hook_rope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged iron grappling hook with 3/4 barbed flukes, recessed guild forge stamp, clevis shackle, and coiled braided hemp rope.
// Pivot: grip-center [0,0,0] | Tip: +Y | Rig: handheld_showcase (core_pivot + skinned rope tail)

export const meta = {
    id: 'iron_grappling_hook_rope',
    name: 'Iron Grappling Hook & Rope',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'climbing_grapple', 'rope_coil'],
    sceneTags: ['weapon', 'tool', 'grappling_hook', 'rope', 'iron', 'adventure', 'dungeon', 'pirate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prongCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4'] },
        hookSpread: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasRopeCoil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Grapple', values: { rarity: 'rare', accentColor: '', prongCount: '4', hookSpread: 0.28, hasRopeCoil: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Hook', values: { rarity: 'common', accentColor: '', prongCount: '3', hookSpread: 0.22, hasRopeCoil: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Boarding Claw', values: { rarity: 'epic', accentColor: '', prongCount: '4', hookSpread: 0.36, hasRopeCoil: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Wayfinder Night Hook', values: { rarity: 'epic', accentColor: '#00E5FF', prongCount: '4', hookSpread: 0.30, hasRopeCoil: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Fluke Climber', values: { rarity: 'common', accentColor: '#FF9E2C', prongCount: '3', hookSpread: 0.34, hasRopeCoil: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_climbing_piton', 'adventurer_rope_lantern', 'pirate_boarding_cutlass', 'dungeon_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prongCount = pick(String(options.prongCount ?? '4'), ['3', '4'], '4');
    const hookSpread = clamp(options.hookSpread, 0.22, 0.36, 0.28);
    const hasRopeCoil = options.hasRopeCoil !== undefined ? Boolean(options.hasRopeCoil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, prongCount, hookSpread, hasRopeCoil, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#434A54', steel: '#9AA6B4', brass: '#B68A4A', leather: '#5A3A22', rope: '#C8AE82', glow: '#FF9E2C' },
        rare: { iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', leather: '#4E311E', rope: '#D4BC90', glow: '#2F81F7' },
        epic: { iron: '#2F3340', steel: '#C6D4E4', brass: '#E2B45A', leather: '#3C2632', rope: '#C2AA88', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const nProngs = prongCount === '3' ? 3 : 4;
    const L = strictLayout({
        S,
        nProngs,
        hasRopeCoil,
        gripLen: 0.22 * S,
        rGrip: 0.026 * S,
        collarH: 0.072 * S,
        collarW: 0.076 * S,
        shankLen: 0.175 * S,
        rShank: 0.024 * S,
        rHub: 0.048 * S,
        hubH: 0.115 * S,
        hookSpread: hookSpread * S,
        prongThick: 0.028 * S,
        finialH: 0.088 * S,
        rRope: 0.013 * S,
        coilDrop: 0.23 * S,
        coilHalfW: 0.078 * S
    });

    const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_hook_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_hook_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matLeather = makeMat('mat_hook_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matRope = makeMat('mat_hook_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matRune = makeMat('mat_hook_rune', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hook_iron) matByName.mat_hook_iron.color.set(p.iron);
        if (matByName.mat_hook_steel) matByName.mat_hook_steel.color.set(p.steel);
        if (matByName.mat_hook_brass) matByName.mat_hook_brass.color.set(p.brass);
        if (matByName.mat_hook_leather) matByName.mat_hook_leather.color.set(p.leather);
        if (matByName.mat_hook_rope) matByName.mat_hook_rope.color.set(p.rope);
        if (matByName.mat_hook_rune) {
            matByName.mat_hook_rune.color.set(g);
            setDayEmissive(matByName.mat_hook_rune, g, 0.30);
            setNightEmissive(matByName.mat_hook_rune, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped leather grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matRune }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'grapple_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Reinforced guard bolster & stamped forge collar housing
    const guardY = gripRes.topY + 0.018 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.056 * S, 0.010 * S],
        [0.052 * S, 0.026 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]
    ], 12), 0.14);
    const guardFlange = markNamedPart(makeMesh('grapple_guard_flange', flangeGeo, matBrass));
    guardFlange.position.set(0, guardY - 0.014 * S, 0);
    animGroup.add(guardFlange);
    flangeGeo.dispose();

    const collarY = guardY + 0.048 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.014 * S, 2, 2.45), 0.14);
    const collarBox = markNamedPart(makeMesh('grapple_collar_housing', collarGeo, matIron));
    collarBox.position.set(0, collarY, 0);
    animGroup.add(collarBox);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.collarW * 0.44), collarY, sz * (L.collarW * 0.44));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Front & back forge guild emblem decals on collar housing
    const crestMat = makeCanvasDecal('mat_hook_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.24, h * 0.54);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.88, w * 0.76, h * 0.54);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.26, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('grapple_crest_front', collarBox, crestMat, [0.050 * S, 0.050 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('grapple_crest_back', collarBox, crestMat, [0.050 * S, 0.050 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Localized wayfinder core gem on core_pivot (<= 10% emissive accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const gemLeft = makeMesh('grapple_wayfinder_gem_l', gemGeo, matRune, false);
    gemLeft.position.set(L.collarW * 0.48, 0, 0);
    corePivot.add(gemLeft);
    const gemRight = makeMesh('grapple_wayfinder_gem_r', gemGeo, matRune, false);
    gemRight.position.set(-L.collarW * 0.48, 0, 0);
    corePivot.add(gemRight);
    gemGeo.dispose();

    // 3. Forged stepped iron shank & brass reinforcement ring
    const shankBaseY = collarY + L.collarH * 0.42;
    const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShank * 1.25, 0], [L.rShank * 1.10, L.shankLen * 0.18],
        [L.rShank * 0.92, L.shankLen * 0.52], [L.rShank * 1.18, L.shankLen * 0.84],
        [L.rShank * 1.48, L.shankLen], [0, L.shankLen]
    ], 10), 0.14);
    const shankMesh = markNamedPart(makeMesh('grapple_iron_shank', shankGeo, matIron));
    shankMesh.position.set(0, shankBaseY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShank * 1.32, 0], [L.rShank * 1.42, 0.012 * S],
        [L.rShank * 1.42, 0.028 * S], [L.rShank * 1.32, 0.038 * S], [0, 0.038 * S]
    ], 12), 0.12);
    const midBand = makeMesh('grapple_shank_band', midBandGeo, matBrass);
    midBand.position.set(0, shankBaseY + L.shankLen * 0.44, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // 4. Forged Grappling Crown Hub, Gusset Collar, Finial Spike & 3/4 Curved Barbed Flukes
    const hubBaseY = shankBaseY + L.shankLen - 0.012 * S;
    const hubCenterY = hubBaseY + L.hubH * 0.52;
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 0.84, 0], [L.rHub * 1.06, L.hubH * 0.25],
        [L.rHub * 1.10, L.hubH * 0.72], [L.rHub * 0.86, L.hubH], [0, L.hubH]
    ], 12), 0.15);
    const crownHub = markNamedPart(makeMesh('grapple_crown_hub', hubGeo, matIron));
    crownHub.position.set(0, hubBaseY, 0);
    animGroup.add(crownHub);
    hubGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 1.24, 0], [L.rHub * 1.32, 0.014 * S],
        [L.rHub * 1.28, 0.032 * S], [L.rHub * 1.14, 0.040 * S], [0, 0.040 * S]
    ], 12), 0.14);
    const gussetCollar = makeMesh('grapple_gusset_collar', gussetGeo, matBrass);
    gussetCollar.position.set(0, hubBaseY + 0.014 * S, 0);
    animGroup.add(gussetCollar);
    gussetGeo.dispose();

    const finialBaseY = hubBaseY + L.hubH - 0.008 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 0.76, 0], [L.rHub * 0.62, L.finialH * 0.28],
        [L.rHub * 0.34, L.finialH * 0.72], [0.006 * S, L.finialH], [0, L.finialH]
    ], 8), 0.18);
    const finialSpike = markNamedPart(makeMesh('grapple_crown_finial', finialGeo, matSteel));
    finialSpike.position.set(0, finialBaseY, 0);
    animGroup.add(finialSpike);
    finialGeo.dispose();

    const spread = L.hookSpread * 0.5;
    const prongPts = [
        [0.010 * S, 0.040 * S],
        [spread * 0.42, 0.092 * S],
        [spread * 0.86, 0.100 * S],
        [spread * 1.00, 0.048 * S],
        [spread * 0.94, -0.018 * S],
        [spread * 0.78, -0.046 * S],
        [spread * 0.68, -0.006 * S],
        [spread * 0.74, 0.040 * S],
        [spread * 0.40, 0.036 * S],
        [0.010 * S, -0.020 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.prongThick, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.18);
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prongThick * 1.48, 0.048 * S, 0.046 * S, 0.009 * S, 2, 2.4), 0.12);
    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.prongThick * 1.75, 8);
    boltGeo.rotateZ(Math.PI * 0.5);

    const prongsGroup = markNamedPart(makeGroup('grapple_prongs_group'));
    prongsGroup.position.set(0, hubCenterY, 0);
    animGroup.add(prongsGroup);

    for (let i = 0; i < L.nProngs; i++) {
        const ang = (i * Math.PI * 2) / L.nProngs;
        const armGrp = makeGroup(`grapple_fluke_${i}`);
        armGrp.rotation.y = ang;

        const prongMesh = makeMesh(`grapple_prong_${i}`, prongGeo, matSteel);
        armGrp.add(prongMesh);

        const lugMesh = makeMesh(`grapple_prong_lug_${i}`, lugGeo, matIron);
        lugMesh.position.set(0, 0.010 * S, L.rHub * 0.96);
        armGrp.add(lugMesh);

        const boltMesh = makeMesh(`grapple_prong_bolt_${i}`, boltGeo, matBrass);
        boltMesh.position.set(0, 0.010 * S, L.rHub * 1.12);
        armGrp.add(boltMesh);

        prongsGroup.add(armGrp);
    }
    prongGeo.dispose();
    lugGeo.dispose();
    boltGeo.dispose();

    // 5. Heavy Forged Pommel Swivel Eye & Clevis Shackle
    const pommelEyeY = gripRes.pommelBottomY - 0.014 * S;
    const eyeGeo = new THREE.TorusGeometry(0.024 * S, 0.009 * S, 8, 16);
    const pommelEye = markNamedPart(makeMesh('grapple_pommel_eye', eyeGeo, matIron));
    pommelEye.position.set(0, pommelEyeY, 0);
    animGroup.add(pommelEye);
    eyeGeo.dispose();

    const shackleTopY = pommelEyeY - 0.016 * S;
    const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.020 * S, 0.008 * S, 0],
        [-0.024 * S, -0.028 * S, 0],
        [-0.014 * S, -0.052 * S, 0],
        [0, -0.058 * S, 0],
        [0.014 * S, -0.052 * S, 0],
        [0.024 * S, -0.028 * S, 0],
        [0.020 * S, 0.008 * S, 0]
    ], 0.0085 * S, 16, 8, { profile: 'round' }), 0.14);
    const shackleMesh = markNamedPart(makeMesh('grapple_clevis_shackle', shackleGeo, matSteel));
    shackleMesh.position.set(0, shackleTopY, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.058 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const shacklePin = makeMesh('grapple_shackle_pin', pinGeo, matBrass);
    shacklePin.position.set(0, shackleTopY + 0.002 * S, 0);
    animGroup.add(shacklePin);
    pinGeo.dispose();

    // 6. Braided Hemp Rope Coil, Leather Cinch Straps & Skinned Dangling Rope Tail (Structure Knob)
    if (L.hasRopeCoil) {
        const ropeAnchorY = shackleTopY - 0.056 * S;
        const ropeGroup = markNamedPart(makeGroup('grapple_rope_bundle'));
        ropeGroup.position.set(0, ropeAnchorY, 0);
        animGroup.add(ropeGroup);

        // Spliced hemp eye-knot linked through the iron shackle
        const spliceGeo = makeTaperedTube([
            [0, 0.016 * S, -0.018 * S],
            [0, -0.004 * S, -0.022 * S],
            [0, -0.032 * S, -0.010 * S],
            [0, -0.032 * S, 0.010 * S],
            [0, -0.004 * S, 0.022 * S],
            [0, 0.016 * S, 0.018 * S]
        ], L.rRope * 0.92, 16, 8, { closed: true, profile: 'round' });
        ropeGroup.add(makeMesh('rope_eye_splice', spliceGeo, matRope));
        spliceGeo.dispose();

        // Leather whipping collar binding the eye-splice
        const whipGeo = makeLatheProfile([
            [0, -0.052 * S], [0.022 * S, -0.052 * S], [0.026 * S, -0.038 * S],
            [0.026 * S, -0.022 * S], [0.021 * S, -0.016 * S], [0, -0.016 * S]
        ], 12);
        ropeGroup.add(makeMesh('rope_whipping_collar', whipGeo, matLeather));
        whipGeo.dispose();

        const whipCordGeo = wrapRibbonOnSurface(0.024 * S, -0.050 * S, -0.020 * S, {
            turns: 3.2, samples: 28, thickness: 0.004 * S, width: 0.005 * S, embed: 0.001 * S, profile: 'round'
        });
        ropeGroup.add(makeMesh('rope_whipping_cord', whipCordGeo, matBrass));
        whipCordGeo.dispose();

        // 4 overlapping braided hemp coil loops hanging below the shackle
        const loopCount = 4;
        for (let i = 0; i < loopCount; i++) {
            const frac = (i - (loopCount - 1) * 0.5) / ((loopCount - 1) * 0.5);
            const xOff = frac * 0.022 * S;
            const zOff = (i % 2 === 0 ? 1 : -1) * 0.008 * S;
            const drop = L.coilDrop * (0.94 + 0.06 * Math.cos(frac * 1.1));
            const halfW = L.coilHalfW * (0.92 + 0.08 * (1 - Math.abs(frac)));
            const pts = [];
            const segs = 16;
            for (let k = 0; k < segs; k++) {
                const a = (k / segs) * Math.PI * 2;
                const px = xOff + Math.sin(a) * halfW * 0.36;
                const py = -0.036 * S - (1 - Math.cos(a)) * drop * 0.5;
                const pz = zOff + Math.sin(a) * halfW;
                pts.push([px, py, pz]);
            }
            const loopGeo = makeTaperedTube(pts, L.rRope, 22, 7, { closed: true, profile: 'round' });
            const loopMesh = makeMesh(`rope_coil_loop_${i}`, loopGeo, matRope);
            loopMesh.rotation.z = (rand() - 0.5) * 0.06;
            ropeGroup.add(loopMesh);
            loopGeo.dispose();
        }

        // Two leather cinch straps + chunky brass buckles binding the rope coil
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4), 0.14);
        for (const [idx, strapY] of [-0.095 * S, -0.185 * S].entries()) {
            const strapPts = [];
            const rX = 0.044 * S;
            const rZ = L.coilHalfW * 0.96;
            for (let k = 0; k < 14; k++) {
                const a = (k / 14) * Math.PI * 2;
                strapPts.push([Math.cos(a) * rX, strapY, Math.sin(a) * rZ]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 6, { closed: true, profile: 'strap', aspect: 0.45 });
            ropeGroup.add(makeMesh(`rope_cinch_strap_${idx}`, strapGeo, matLeather));
            strapGeo.dispose();

            const buckle = makeMesh(`rope_cinch_buckle_${idx}`, buckleGeo, matBrass);
            buckle.position.set(rX + 0.004 * S, strapY, 0);
            buckle.rotation.y = Math.PI * 0.5;
            ropeGroup.add(buckle);
        }
        buckleGeo.dispose();

        // Short skinned dangling rope tail (<= 0.145 * S) + brass aglet stopper
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.014 * S, ropeAnchorY - 0.046 * S, -0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const ropeTail = makeSkinnedTube('grapple_rope_tail', [
            [0, 0, 0],
            [0.016 * S, -0.055 * S, -0.018 * S],
            [0.024 * S, -0.125 * S, -0.026 * S]
        ], [L.rRope * 0.92, L.rRope * 0.88, L.rRope * 0.72], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of ropeTail.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.013 * S, -0.014 * S], [0.015 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]
        ], 10), 0.14);
        const aglet = makeMesh('rope_tail_aglet', agletGeo, matBrass);
        aglet.position.set(...ropeTail.tipLocalPos);
        ropeTail.tipBone.add(aglet);
        agletGeo.dispose();
    }

    // 7. Hardware Interface Sockets & Analytical Colliders
    const finialTipY = finialBaseY + L.finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, finialTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_grapple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_grapple_crown', type: 'sphere', parentNode: animGroup,
        center: [0, hubCenterY + 0.02 * S, 0], radius: spread * 0.92, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}