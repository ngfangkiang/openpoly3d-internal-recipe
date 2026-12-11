// Asset: tactical_ballistic_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z armor face)
export const meta = {
    id: 'tactical_ballistic_shield',
    name: 'Tactical Ballistic Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'tactical_light', 'ballistic_viewport', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'ballistic', 'tactical', 'scifi_trooper', 'riot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'swat_obsidian', options: ['swat_obsidian', 'urban_cobalt', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.86, max: 1.22, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.66, step: 0.03 },
        hasTacticalLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SWAT Breacher Shield', values: { finish: 'swat_obsidian', accentColor: '', shieldHeight: 1.04, shieldWidth: 0.56, hasTacticalLights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Entry Buckler', values: { finish: 'urban_cobalt', accentColor: '', shieldHeight: 0.86, shieldWidth: 0.48, hasTacticalLights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Fortress Shield', values: { finish: 'swat_obsidian', accentColor: '#FF9E2C', shieldHeight: 1.22, shieldWidth: 0.66, hasTacticalLights: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night-Ops Strobe Shield', values: { finish: 'swat_obsidian', accentColor: '#00E5FF', shieldHeight: 1.04, shieldWidth: 0.58, hasTacticalLights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Shield', values: { finish: 'desert_tan', accentColor: '#FF9E2C', shieldHeight: 0.98, shieldWidth: 0.62, hasTacticalLights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_breacher_shotgun', 'swat_vinyl_trooper', 'tactical_helmet_visor', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['swat_obsidian', 'urban_cobalt', 'desert_tan'], 'swat_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.86, 1.22, 1.04);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.66, 0.56);
    const hasTacticalLights = options.hasTacticalLights !== undefined ? Boolean(options.hasTacticalLights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ finish, accentColor, shieldHeight, shieldWidth, hasTacticalLights, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        swat_obsidian: { body: '#2C323B', plate: '#3D4654', metal: '#788496', rubber: '#1F2329', strap: '#353A42', glass: '#7BC8E8', glow: '#00E5FF', stripe: '#F0B429' },
        urban_cobalt: { body: '#263B59', plate: '#36527A', metal: '#9AA8BA', rubber: '#1E242D', strap: '#2D3847', glass: '#8FD3F4', glow: '#38BDF8', stripe: '#E8F0F8' },
        desert_tan: { body: '#8C7A5B', plate: '#6E5F45', metal: '#5A5E63', rubber: '#2B2824', strap: '#544634', glass: '#A2D5C6', glow: '#FF9E2C', stripe: '#F4D06F' }
    };
    const pal = PALETTES[finish] || PALETTES.swat_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = shieldHeight * S;
    const W = shieldWidth * S;
    const plateThick = 0.056 * S;
    const plateBackZ = 0.072 * S;
    const plateCenterZ = plateBackZ + plateThick * 0.5;
    const plateFrontZ = plateBackZ + plateThick;

    const L = strictLayout({
        S, H, W,
        hw: W * 0.5,
        hh: H * 0.5,
        plateThick,
        plateBackZ,
        plateCenterZ,
        plateFrontZ,
        viewY: H * 0.24,
        viewW: W * 0.54,
        viewH: H * 0.155,
        gripLen: 0.18 * S,
        rGrip: 0.022 * S,
        rBolt: 0.011 * S,
        rCore: 0.024 * S
    });

    const matBody = makeMat('mat_shield_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matPlate = makeMat('mat_shield_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shield_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_shield_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.swat_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_body) matByName.mat_shield_body.color.set(p.body);
        if (matByName.mat_shield_plate) matByName.mat_shield_plate.color.set(p.plate);
        if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
        if (matByName.mat_shield_rubber) matByName.mat_shield_rubber.color.set(p.rubber);
        if (matByName.mat_shield_strap) matByName.mat_shield_strap.color.set(p.strap);
        if (matByName.mat_shield_glass) matByName.mat_shield_glass.color.set(p.glass);
        if (matByName.mat_shield_glow) {
            matByName.mat_shield_glow.color.set(g);
            setDayEmissive(matByName.mat_shield_glow, g, 0.35);
            setNightEmissive(matByName.mat_shield_glow, g, 1.65);
        }
    });

    // 1. Primary Ballistic Shield Body with See-Through Viewport Cutout (+Z face)
    const hw = L.hw;
    const hh = L.hh;
    const hvw = L.viewW * 0.5;
    const hvh = L.viewH * 0.5;
    const vy = L.viewY;
    const cCut = 0.016 * S;

    const shieldOutline = [
        [-hw * 0.78, -hh],
        [hw * 0.78, -hh],
        [hw * 0.96, -hh * 0.72],
        [hw * 0.96, hh * 0.06],
        [hw * 0.85, hh * 0.16],
        [hw * 0.85, hh * 0.30],
        [hw, hh * 0.38],
        [hw, hh * 0.78],
        [hw * 0.74, hh],
        [0, hh * 1.03],
        [-hw * 0.74, hh],
        [-hw, hh * 0.78],
        [-hw, hh * 0.38],
        [-hw * 0.85, hh * 0.30],
        [-hw * 0.85, hh * 0.16],
        [-hw * 0.96, hh * 0.06],
        [-hw * 0.96, -hh * 0.72]
    ];
    const viewHoleCW = [
        [-hvw + cCut, vy + hvh],
        [hvw - cCut, vy + hvh],
        [hvw, vy + hvh - cCut],
        [hvw, vy - hvh + cCut],
        [hvw - cCut, vy - hvh],
        [-hvw + cCut, vy - hvh],
        [-hvw, vy - hvh + cCut],
        [-hvw, vy + hvh - cCut]
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldOutline, L.plateThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [viewHoleCW]
    }), 0.14);
    const bodyMesh = markNamedPart(makeMesh('shield_armor_body', bodyGeo, matBody));
    bodyMesh.position.set(0, 0, L.plateCenterZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Reinforced Viewport Bezel, Gasket, Brow Hood & Ballistic Glass
    const bz = 0.036 * S;
    const bezelOuter = [
        [-(hvw + bz), vy - (hvh + bz * 0.85)],
        [hvw + bz, vy - (hvh + bz * 0.85)],
        [hvw + bz * 1.15, vy],
        [hvw + bz, vy + (hvh + bz * 0.85)],
        [-(hvw + bz), vy + (hvh + bz * 0.85)],
        [-(hvw + bz * 1.15), vy]
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuter, 0.024 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [viewHoleCW]
    }), 0.16);
    const bezelMesh = markNamedPart(makeMesh('shield_viewport_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, 0, L.plateFrontZ + 0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const glassGeo = makeRoundedBox(L.viewW + 0.014 * S, L.viewH + 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const glassMesh = markNamedPart(makeMesh('shield_ballistic_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, vy, L.plateCenterZ + 0.004 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + 0.095 * S, 0.028 * S, 0.048 * S, 0.009 * S, 2, 2.5));
    const browHood = markNamedPart(makeMesh('shield_brow_hood', browGeo, matRubber));
    browHood.position.set(0, vy + hvh + bz + 0.012 * S, L.plateFrontZ + 0.018 * S);
    browHood.rotation.x = 0.18;
    animGroup.add(browHood);
    browGeo.dispose();

    // 3. Secondary Front Layered Ceramic Strike Plates & Bumper Guards
    const lowerPlateY = -hh * 0.24;
    const lowerPlateH = H * 0.44;
    const lowerPlateW = W * 0.78;
    const lpHw = lowerPlateW * 0.5;
    const lpHh = lowerPlateH * 0.5;
    const lowerPlatePts = [
        [-lpHw * 0.86, -lpHh],
        [lpHw * 0.86, -lpHh],
        [lpHw, -lpHh * 0.65],
        [lpHw, lpHh * 0.82],
        [lpHw * 0.82, lpHh],
        [-lpHw * 0.82, lpHh],
        [-lpHw, lpHh * 0.82],
        [-lpHw, -lpHh * 0.65]
    ];
    const lowerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPlatePts, 0.020 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const lowerPlate = markNamedPart(makeMesh('shield_lower_strike_plate', lowerPlateGeo, matPlate));
    lowerPlate.position.set(0, lowerPlateY, L.plateFrontZ + 0.008 * S);
    animGroup.add(lowerPlate);
    lowerPlateGeo.dispose();

    const upperCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(W * 0.62, H * 0.072, 0.024 * S, 0.009 * S, 2, 2.5));
    const upperCrest = markNamedPart(makeMesh('shield_upper_crown_plate', upperCrestGeo, matPlate));
    upperCrest.position.set(0, hh * 0.88, L.plateFrontZ + 0.008 * S);
    animGroup.add(upperCrest);
    upperCrestGeo.dispose();

    // Heavy Lower Breaching Bumper & Impact Studs
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(W * 0.80, 0.056 * S, L.plateThick + 0.036 * S, 0.014 * S, 2, 2.5));
    const bumperMesh = markNamedPart(makeMesh('shield_lower_bumper', bumperGeo, matRubber));
    bumperMesh.position.set(0, -hh + 0.016 * S, L.plateCenterZ + 0.008 * S);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    for (const [idx, sx] of [-0.30, -0.10, 0.10, 0.30].entries()) {
        const stud = makeMesh(`shield_bumper_stud_${idx + 1}`, studGeo, matMetal);
        stud.position.set(sx * W, -hh + 0.018 * S, L.plateFrontZ + 0.024 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Side Edge Impact Guards
    const sideGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, H * 0.36, L.plateThick + 0.020 * S, 0.010 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const sg = makeMesh(`shield_side_guard_${sx > 0 ? 'l' : 'r'}`, sideGuardGeo, matRubber);
        sg.position.set(sx * (hw * 0.94), -hh * 0.34, L.plateCenterZ + 0.002 * S);
        animGroup.add(sg);
    }
    sideGuardGeo.dispose();

    // 4. Tertiary Hardware: Viewport Bolts & Strike-Plate Rivets
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-hvw - bz * 0.55, vy + hvh + bz * 0.42],
        [0, vy + hvh + bz * 0.48],
        [hvw + bz * 0.55, vy + hvh + bz * 0.42],
        [-hvw - bz * 0.55, vy - hvh - bz * 0.42],
        [0, vy - hvh - bz * 0.48],
        [hvw + bz * 0.55, vy - hvh - bz * 0.42],
        [-hvw - bz * 0.72, vy],
        [hvw + bz * 0.72, vy]
    ];
    for (const [i, [bx, by]] of boltCoords.entries()) {
        const b = makeMesh(`shield_viewport_bolt_${i + 1}`, boltGeo, matMetal);
        b.position.set(bx, by, L.plateFrontZ + 0.021 * S);
        animGroup.add(b);
    }
    const cornerOffsets = [
        [-lpHw * 0.80, lowerPlateY + lpHh * 0.78],
        [lpHw * 0.80, lowerPlateY + lpHh * 0.78],
        [-lpHw * 0.76, lowerPlateY - lpHh * 0.78],
        [lpHw * 0.76, lowerPlateY - lpHh * 0.78]
    ];
    for (const [i, [rx, ry]] of cornerOffsets.entries()) {
        const rv = makeMesh(`shield_plate_rivet_${i + 1}`, boltGeo, matMetal);
        rv.position.set(rx, ry, L.plateFrontZ + 0.020 * S);
        animGroup.add(rv);
    }
    boltGeo.dispose();

    // 5. High-Res Tactical Stencil & Unit Insignia Decal on Lower Front Strike Plate
    const decalMat = makeCanvasDecal('mat_shield_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        // Hazard corner brackets
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        const m = 28;
        const arm = 58;
        ctx2d.beginPath();
        ctx2d.moveTo(m, m + arm); ctx2d.lineTo(m, m); ctx2d.lineTo(m + arm, m);
        ctx2d.moveTo(w - m - arm, m); ctx2d.lineTo(w - m, m); ctx2d.lineTo(w - m, m + arm);
        ctx2d.moveTo(m, h - m - arm); ctx2d.lineTo(m, h - m); ctx2d.lineTo(m + arm, h - m);
        ctx2d.moveTo(w - m - arm, h - m); ctx2d.lineTo(w - m, h - m); ctx2d.lineTo(w - m, h - m - arm);
        ctx2d.stroke();

        // Bold tactical chevron emblem
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.38);
        ctx2d.lineTo(w * 0.68, h * 0.45);
        ctx2d.lineTo(w * 0.50, h * 0.31);
        ctx2d.lineTo(w * 0.32, h * 0.45);
        ctx2d.lineTo(w * 0.24, h * 0.38);
        ctx2d.closePath();
        ctx2d.fill();

        // Unit designation text
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS-04', w * 0.50, h * 0.63, w * 0.76);

        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LEVEL IV BALLISTIC', w * 0.50, h * 0.80, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('shield_tactical_stencil', lowerPlate, decalMat, [lowerPlateW * 0.74, lowerPlateH * 0.74], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Asymmetric Upper-Left Tactical Transponder / Strobe Core (`core_pivot`)
    const coreAnchorX = hw * 0.74;
    const coreAnchorY = hh * 0.66;
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const podHousing = markNamedPart(makeMesh('shield_transponder_pod', podHousingGeo, matRubber));
    podHousing.position.set(coreAnchorX, coreAnchorY, L.plateFrontZ + 0.014 * S);
    animGroup.add(podHousing);
    podHousingGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0, 0], [0.006 * S, 0.075 * S, -0.006 * S]], [0.007 * S, 0.004 * S], 6, 8);
    const antMesh = makeMesh('shield_transponder_antenna', antGeo, matRubber);
    antMesh.position.set(coreAnchorX + 0.012 * S, coreAnchorY + 0.042 * S, L.plateFrontZ + 0.012 * S);
    animGroup.add(antMesh);
    antGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreAnchorX, coreAnchorY, L.plateFrontZ + 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.92, 1.15, 0.55);
    corePivot.add(makeMesh('shield_strobe_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    // 7. Structure Knob: Twin Tactical LED Floodlight Pods & Cables
    if (hasTacticalLights) {
        const lightPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.052 * S, 0.050 * S, 0.011 * S, 2, 2.5));
        const lensGeo = makeRoundedBox(0.066 * S, 0.030 * S, 0.012 * S, 0.004 * S, 2, 2.3);
        const cageBarGeo = makeRoundedBox(0.080 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (hw * 0.50);
            const ly = hh * 0.86;
            const pod = markNamedPart(makeMesh(`shield_light_pod_${tag}`, lightPodGeo, matMetal));
            pod.position.set(lx, ly, L.plateFrontZ + 0.024 * S);
            animGroup.add(pod);

            const lens = makeMesh(`shield_light_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(lx, ly, L.plateFrontZ + 0.048 * S);
            animGroup.add(lens);

            const cage = makeMesh(`shield_light_cage_${tag}`, cageBarGeo, matRubber);
            cage.position.set(lx, ly, L.plateFrontZ + 0.056 * S);
            animGroup.add(cage);

            const cableGeo = makeTaperedTube([
                [lx, ly - 0.020 * S, L.plateFrontZ + 0.018 * S],
                [lx + sx * 0.024 * S, ly - 0.055 * S, L.plateFrontZ + 0.012 * S],
                [lx + sx * 0.016 * S, vy + hvh + 0.025 * S, L.plateCenterZ]
            ], 0.0065 * S, 8, 6);
            animGroup.add(makeMesh(`shield_light_cable_${tag}`, cableGeo, matRubber));
            cableGeo.dispose();
        }
        lightPodGeo.dispose();
        lensGeo.dispose();
        cageBarGeo.dispose();
    }

    // 8. Rear Ergonomic Assembly (-Z Face — Prevents Blank Shield Back)
    // Primary Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_grip_handle'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Upper & Lower Forged Grip Standoff Brackets (connect [0, ±0.08*S, 0] solidly into shield backplate)
    const standoffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.032 * S, L.plateBackZ + 0.022 * S, 0.008 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const bracket = makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, standoffGeo, matMetal);
        bracket.position.set(0, sy * (L.gripLen * 0.48), L.plateBackZ * 0.5 + 0.004 * S);
        animGroup.add(bracket);
    }
    standoffGeo.dispose();

    // Quilted EVA Forearm Cushion Pad (offset slightly on -X forearm side behind grip)
    const padX = -hw * 0.34;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.24 * S, 0.032 * S, 0.012 * S, 2, 2.5));
    const padMesh = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matRubber));
    padMesh.position.set(padX, -0.02 * S, L.plateBackZ - 0.012 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Twin Arched Forearm Retention Straps & Cam Buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [idx, sy] of [-0.08 * S, 0.04 * S].entries()) {
        const strapPts = [
            [padX - 0.056 * S, sy, L.plateBackZ + 0.004 * S],
            [padX - 0.048 * S, sy, L.plateBackZ - 0.068 * S],
            [padX, sy, L.plateBackZ - 0.092 * S],
            [padX + 0.048 * S, sy, L.plateBackZ - 0.068 * S],
            [padX + 0.056 * S, sy, L.plateBackZ + 0.004 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 8, {
            profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matStrap)));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matMetal);
        buckle.position.set(padX, sy, L.plateBackZ - 0.095 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Rear Structural Stiffening Spine Ribs & Recessed Battery/Diagnostics Pack
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, H * 0.42, 0.020 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`shield_rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matPlate);
        rib.position.set(sx * (hw * 0.62), -hh * 0.32, L.plateBackZ - 0.006 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeRecessedPanel(W * 0.34, H * 0.14, 0.032 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '-z' }));
    const battPack = markNamedPart(makeMesh('shield_rear_battery_pack', battGeo, matMetal));
    battPack.position.set(hw * 0.36, -hh * 0.44, L.plateBackZ - 0.012 * S);
    animGroup.add(battPack);
    battGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const statusLed = makeMesh('shield_rear_status_led', statusLedGeo, matGlow, false);
    statusLed.position.set(hw * 0.36, -hh * 0.44, L.plateBackZ - 0.025 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.viewY, L.plateFrontZ + 0.040 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, hh * 0.90, L.plateFrontZ + 0.024 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });

    addAutoCollider(bodyMesh, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(gripRes.group, { name: 'col_shield_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}