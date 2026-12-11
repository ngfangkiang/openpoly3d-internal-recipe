// Asset: soviet_cloning_vat_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'soviet_cloning_vat_tank',
    name: 'Soviet Cloning Vat Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'interactive_console'],
    sceneTags: ['soviet', 'cloning', 'vat', 'tank', 'bio_chamber', 'factory', 'machinery', 'industrial', 'retro_scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_bunker', options: ['red_bunker', 'olive_reactor', 'arctic_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vatHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasSideManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Bunker Cloning Vat', values: { colorway: 'red_bunker', accentColor: '', vatHeight: 1.0, ribCount: 4, hasSideManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Pod', values: { colorway: 'olive_reactor', accentColor: '', vatHeight: 0.85, ribCount: 3, hasSideManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Rib Bio Tower', values: { colorway: 'red_bunker', accentColor: '#00E5FF', vatHeight: 1.25, ribCount: 6, hasSideManifold: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Incubation', values: { colorway: 'red_bunker', accentColor: '#39FF88', vatHeight: 1.05, ribCount: 4, hasSideManifold: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Cryo Chamber', values: { colorway: 'arctic_lab', accentColor: '#FF9E2C', vatHeight: 1.15, ribCount: 5, hasSideManifold: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['soviet_tesla_coil_tower', 'soviet_bio_console_desk', 'soviet_coolant_pipe_manifold', 'soviet_cryo_storage_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_bunker', 'olive_reactor', 'arctic_lab'], 'red_bunker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vatHeight = clamp(options.vatHeight, 0.85, 1.25, 1.0);
    const ribCount = clampInt(options.ribCount, 3, 6, 4);
    const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vatHeight, ribCount, hasSideManifold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_bunker: { steel: '#464E4B', trim: '#B8323A', iron: '#2B3036', brass: '#D4A24C', plinth: '#50565E', glass: '#AEE8F0', specimen: '#88C8B4', glow: '#34E89E', beacon: '#FF3B4E' },
        olive_reactor: { steel: '#4B5842', trim: '#C98A32', iron: '#282E30', brass: '#CFA052', plinth: '#4D524C', glass: '#B8E8D8', specimen: '#98C4A0', glow: '#FF9E2C', beacon: '#FF5522' },
        arctic_lab: { steel: '#7A8A96', trim: '#C93B4B', iron: '#2E3742', brass: '#B8C4D0', plinth: '#5C6570', glass: '#B4ECFF', specimen: '#9AC6D8', glow: '#00E5FF', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_bunker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const sumpTopY = baseH + 0.44 * S;
    const vatBotY = sumpTopY - 0.03 * S;
    const vatH = 1.18 * S * vatHeight;
    const vatTopY = vatBotY + vatH;
    const capBotY = vatTopY - 0.03 * S;
    const capTopY = capBotY + 0.36 * S;

    const L = strictLayout({
        S,
        vatHeight,
        ribCount,
        baseW: 1.52 * S,
        baseH,
        baseD: 1.52 * S,
        sumpTopY,
        vatBotY,
        vatH,
        vatTopY,
        vatMidY: (vatBotY + vatTopY) * 0.5,
        capBotY,
        capTopY,
        rVat: 0.41 * S,
        rCollar: 0.50 * S,
        rGear: 0.17 * S,
        rManifold: 0.14 * S,
        portY: baseH + 0.22 * S,
        pumpY: baseH + 0.23 * S
    });

    const matPlinth = makeMat('mat_vat_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04 });
    const matSteel = makeMat('mat_vat_steel', 'primary_surface', { color: pal.steel, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_vat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.52 });
    const matIron = makeMat('mat_vat_iron', 'secondary_trim', { color: pal.iron, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_vat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matRotor = makeMat('mat_vat_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGear = makeMat('mat_vat_gear', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matSpecimen = makeMat('mat_vat_specimen', 'organic_skin', { color: pal.specimen, roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_vat_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_vat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_vat_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.35, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_bunker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vat_plinth) matByName.mat_vat_plinth.color.set(p.plinth);
        if (matByName.mat_vat_steel) matByName.mat_vat_steel.color.set(p.steel);
        if (matByName.mat_vat_trim) matByName.mat_vat_trim.color.set(p.trim);
        if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
        if (matByName.mat_vat_brass) matByName.mat_vat_brass.color.set(p.brass);
        if (matByName.mat_vat_rotor) matByName.mat_vat_rotor.color.set(p.brass);
        if (matByName.mat_vat_gear) matByName.mat_vat_gear.color.set(p.brass);
        if (matByName.mat_vat_specimen) matByName.mat_vat_specimen.color.set(p.specimen);
        if (matByName.mat_vat_glass) matByName.mat_vat_glass.color.set(p.glass);
        if (matByName.mat_vat_bio_glow) {
            matByName.mat_vat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_vat_bio_glow, g, 0.32);
            setNightEmissive(matByName.mat_vat_bio_glow, g, 1.45);
        }
        if (matByName.mat_vat_beacon) {
            matByName.mat_vat_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_vat_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_vat_beacon, p.beacon, 1.65);
        }
    });

    // 1. Concrete Foundation Plinth & Corner Anchor Bolts
    const basePlinth = markNamedPart(makeMesh('vat_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)), matPlinth));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const anchorBoltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`vat_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Heavy Soviet Armored Sump Pedestal & Crimson Collar
    const sumpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.58 * S, 0],
        [0.58 * S, 0.08 * S],
        [0.52 * S, 0.14 * S],
        [0.50 * S, 0.36 * S],
        [0.54 * S, 0.39 * S],
        [0.54 * S, 0.455 * S],
        [0.44 * S, 0.455 * S],
        [0.39 * S, 0.42 * S],
        [0, 0.42 * S]
    ], 24));
    const lowerSump = markNamedPart(makeMesh('vat_lower_sump', sumpGeo, matSteel));
    lowerSump.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(lowerSump);
    sumpGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
        [0.49 * S, 0],
        [0.555 * S, 0],
        [0.555 * S, 0.09 * S],
        [0.49 * S, 0.09 * S]
    ], 24);
    const lowerCollar = markNamedPart(makeMesh('vat_lower_collar_band', lowerCollarGeo, matTrim));
    lowerCollar.position.set(0, L.baseH + 0.22 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    // 4 Radial Heavy Gusset Buttresses on Sump Base
    const gussetPts = [[0, 0], [0.18 * S, 0], [0.16 * S, 0.05 * S], [0.06 * S, 0.24 * S], [0, 0.24 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    for (let g = 0; g < 4; g++) {
        const ang = (g + 0.5) * Math.PI * 0.5;
        const gusset = makeMesh(`vat_base_gusset_${g + 1}`, gussetGeo, matIron);
        gusset.position.set(Math.sin(ang) * 0.48 * S, L.baseH - 0.01 * S, Math.cos(ang) * 0.48 * S);
        gusset.rotation.y = ang - Math.PI * 0.5;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 3. Inner Nutrient Diffuser Grate & Pressurized Glass Cylinder
    const diffuserGeo = makeLatheProfile([
        [0, 0],
        [0.37 * S, 0],
        [0.37 * S, 0.045 * S],
        [0.24 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 20);
    const diffuserBase = markNamedPart(makeMesh('vat_diffuser_pad', diffuserGeo, matGlow, false));
    diffuserBase.position.set(0, L.sumpTopY - 0.045 * S, 0);
    animGroup.add(diffuserBase);
    diffuserGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rVat, 0],
        [L.rVat, L.vatH],
        [0, L.vatH]
    ], 28);
    const vatGlass = markNamedPart(makeMesh('vat_glass_cylinder', glassGeo, matGlass, false));
    vatGlass.position.set(0, L.vatBotY, 0);
    animGroup.add(vatGlass);
    glassGeo.dispose();

    // 4. Suspended Stylized Clone Specimen (Zero-G Prismatic Float Pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.vatMidY, 0], {
        role: 'specimen_float', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.045 * S, 0.045 * S] },
        idleMotion: { bobAmpMeters: 0.032 * S, bobHz: 0.42 }
    }));

    const specTorso = makeMesh('vat_specimen_torso', makeRoundedBox(0.20 * S, 0.28 * S, 0.13 * S, 0.055 * S, 2, 2.4), matSpecimen, false);
    specTorso.position.set(0, -0.02 * S, 0);
    specTorso.userData.allowFloat = true;

    const specHead = makeMesh('vat_specimen_head', makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.02, scaleX: 0.94, scaleY: 1.06, scaleZ: 0.96, seed: 11 }), matSpecimen, false);
    specHead.position.set(0, 0.22 * S, 0.01 * S);
    specHead.userData.allowFloat = true;

    const specMask = makeMesh('vat_specimen_respirator', makeRoundedBox(0.13 * S, 0.08 * S, 0.09 * S, 0.024 * S, 2, 2.5), matIron, false);
    specMask.position.set(0, 0.19 * S, 0.085 * S);
    specMask.userData.allowFloat = true;

    const specVisor = makeMesh('vat_specimen_visor', makeRoundedBox(0.11 * S, 0.034 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    specVisor.position.set(0, 0.235 * S, 0.105 * S);
    specVisor.userData.allowFloat = true;

    floatPivot.add(specTorso, specHead, specMask, specVisor);

    const limbGeo = makeRoundedBox(0.068 * S, 0.22 * S, 0.068 * S, 0.028 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`vat_specimen_arm_${sgn > 0 ? 'l' : 'r'}`, limbGeo, matSpecimen, false);
        arm.position.set(sgn * 0.135 * S, -0.01 * S, 0.045 * S);
        arm.rotation.set(-0.35, 0, sgn * 0.22);
        arm.userData.allowFloat = true;
        const leg = makeMesh(`vat_specimen_leg_${sgn > 0 ? 'l' : 'r'}`, limbGeo, matSpecimen, false);
        leg.position.set(sgn * 0.062 * S, -0.22 * S, 0.025 * S);
        leg.rotation.set(0.28, 0, sgn * 0.08);
        leg.userData.allowFloat = true;
        floatPivot.add(arm, leg);
    }
    limbGeo.dispose();

    // Umbilical Feed Tubes anchoring specimen mask & back to top cap / lower sump
    const topUmbilicalGeo = makeTaperedTube([
        [0, 0.19 * S, 0.11 * S],
        [0.05 * S, 0.30 * S, 0.14 * S],
        [0.08 * S, L.vatH * 0.44, 0.06 * S],
        [0.04 * S, L.vatH * 0.54, 0.02 * S]
    ], 0.018 * S, 12, 8);
    const topUmbilical = makeMesh('vat_umbilical_top', topUmbilicalGeo, matIron, false);
    topUmbilical.userData.allowFloat = true;
    topUmbilicalGeo.dispose();

    const botUmbilicalGeo = makeTaperedTube([
        [0, -0.04 * S, -0.05 * S],
        [-0.06 * S, -0.20 * S, -0.10 * S],
        [-0.04 * S, -L.vatH * 0.48, -0.04 * S]
    ], 0.016 * S, 10, 8);
    const botUmbilical = makeMesh('vat_umbilical_bottom', botUmbilicalGeo, matBrass, false);
    botUmbilical.userData.allowFloat = true;
    botUmbilicalGeo.dispose();
    floatPivot.add(topUmbilical, botUmbilical);

    // Rising Bio-Fluid Bubbles inside Glass Cylinder
    const bubbleSpecs = [
        { p: [-0.20 * S, L.vatBotY + L.vatH * 0.24, 0.16 * S], r: 0.032 * S },
        { p: [0.22 * S, L.vatBotY + L.vatH * 0.38, 0.12 * S], r: 0.026 * S },
        { p: [-0.18 * S, L.vatBotY + L.vatH * 0.68, -0.14 * S], r: 0.036 * S },
        { p: [0.19 * S, L.vatBotY + L.vatH * 0.78, 0.15 * S], r: 0.022 * S }
    ];
    for (const [idx, b] of bubbleSpecs.entries()) {
        const bGeo = new THREE.SphereGeometry(b.r, 8, 8);
        const bubble = makeMesh(`vat_bio_bubble_${idx + 1}`, bGeo, matGlow, false);
        bubble.position.set(b.p[0], b.p[1], b.p[2]);
        bubble.userData.allowFloat = true;
        animGroup.add(bubble);
        bGeo.dispose();
    }

    // 5. Heavy Domed Soviet Top Cap & Lifting Eye-Lugs
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.53 * S, 0.03 * S],
        [0.53 * S, 0.11 * S],
        [0.48 * S, 0.14 * S],
        [0.44 * S, 0.25 * S],
        [0.34 * S, 0.33 * S],
        [0.24 * S, 0.36 * S],
        [0, 0.36 * S]
    ], 24));
    const upperCap = markNamedPart(makeMesh('vat_upper_cap', capGeo, matSteel));
    upperCap.position.set(0, L.capBotY, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    const upperBandGeo = makeLatheProfile([
        [0.455 * S, 0],
        [0.505 * S, 0],
        [0.485 * S, 0.08 * S],
        [0.445 * S, 0.08 * S]
    ], 24);
    const upperBand = makeMesh('vat_upper_collar_band', upperBandGeo, matTrim);
    upperBand.position.set(0, L.capBotY + 0.135 * S, 0);
    animGroup.add(upperBand);
    upperBandGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, 8, 14);
    for (let l = 0; l < 4; l++) {
        const ang = (l + 0.5) * Math.PI * 0.5;
        const lug = makeMesh(`vat_top_lifting_lug_${l + 1}`, lugGeo, matIron);
        lug.position.set(Math.sin(ang) * 0.33 * S, L.capBotY + 0.30 * S, Math.cos(ang) * 0.33 * S);
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 6. External Vertical Armored Ribs & Brass Clamps (Structure Knob: ribCount)
    const ribLen = L.vatH + 0.06 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, ribLen, 0.072 * S, 0.014 * S, 2, 2.5));
    const clampGeo = makeRoundedBox(0.095 * S, 0.055 * S, 0.095 * S, 0.012 * S, 1, 2.5);
    const rRib = L.rVat + 0.048 * S;
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i + 0.5) * ((Math.PI * 2) / L.ribCount);
        const rx = Math.sin(ang) * rRib;
        const rz = Math.cos(ang) * rRib;
        const rib = makeMesh(`vat_armor_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(rx, L.vatMidY, rz);
        rib.rotation.y = ang;
        animGroup.add(rib);

        for (const [k, cy] of [L.vatBotY + 0.08 * S, L.vatTopY - 0.08 * S].entries()) {
            const clampMesh = makeMesh(`vat_rib_clamp_${i + 1}_${k + 1}`, clampGeo, matBrass);
            clampMesh.position.set(rx, cy, rz);
            clampMesh.rotation.y = ang;
            animGroup.add(clampMesh);
        }
    }
    ribGeo.dispose();
    clampGeo.dispose();

    // 7. Top Rotary Warning Beacon & Turbine Ring (rotor_pivot: Y-axis, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.capTopY - 0.01 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.045 * S],
        [0.11 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    rotorPivot.add(makeMesh('vat_beacon_turntable', beaconBaseGeo, matRotor));
    beaconBaseGeo.dispose();

    const finGeo = makeRoundedBox(0.022 * S, 0.13 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 3; b++) {
        const ang = b * ((Math.PI * 2) / 3);
        const fin = makeMesh(`vat_beacon_vane_${b + 1}`, finGeo, matRotor);
        fin.position.set(Math.sin(ang) * 0.095 * S, 0.115 * S, Math.cos(ang) * 0.095 * S);
        fin.rotation.y = ang;
        rotorPivot.add(fin);
    }
    finGeo.dispose();

    const beaconBulb = makeMesh('vat_beacon_core', new THREE.SphereGeometry(0.068 * S, 12, 10), matBeacon, false);
    beaconBulb.position.set(0, 0.12 * S, 0);
    const beaconDome = makeMesh('vat_beacon_glass', new THREE.SphereGeometry(0.092 * S, 12, 10), matGlass, false);
    beaconDome.position.set(0, 0.125 * S, 0);
    rotorPivot.add(beaconBulb, beaconDome);

    // 8. Front Soviet Bio-Telemetry Control Console (+Z)
    const consoleBody = markNamedPart(makeMesh('vat_front_console', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.56 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matIron));
    consoleBody.position.set(0, L.baseH + 0.26 * S, 0.54 * S);
    animGroup.add(consoleBody);

    const crtPanel = makeMesh('vat_console_crt_frame', makeRecessedPanel(0.42 * S, 0.25 * S, 0.06 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matSteel);
    crtPanel.position.set(0, L.baseH + 0.37 * S, 0.68 * S);
    animGroup.add(crtPanel);

    const matCrtDecal = makeCanvasDecal('mat_vat_crt_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1614';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(52, 232, 158, 0.22)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(16, h * 0.58);
        ctx2d.lineTo(w * 0.25, h * 0.58);
        ctx2d.lineTo(w * 0.34, h * 0.22);
        ctx2d.lineTo(w * 0.43, h * 0.80);
        ctx2d.lineTo(w * 0.52, h * 0.58);
        ctx2d.lineTo(w * 0.72, h * 0.58);
        ctx2d.lineTo(w * 0.80, h * 0.34);
        ctx2d.lineTo(w - 16, h * 0.58);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4EA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BIO-VAT 04 // OK', 20, 44, w - 40);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(20, h - 38, w * 0.36, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.44, h - 38, w * 0.48, 18);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('vat_crt_screen', crtPanel, matCrtDecal, [0.34 * S, 0.175 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const btnMats = [matTrim, matBrass, matGlow];
    for (let b = 0; b < 3; b++) {
        const btn = makeMesh(`vat_console_btn_${b + 1}`, btnGeo, btnMats[b], b < 2);
        btn.position.set((-0.13 + b * 0.13) * S, L.baseH + 0.14 * S, 0.685 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // 9. Rear Coolant Pump Housing, Cooling Fins & Spinning Gear (-Z, gear_pivot: radial_z AO)
    const pumpBox = markNamedPart(makeMesh('vat_rear_pump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matIron));
    pumpBox.position.set(0, L.pumpY, -0.52 * S);
    animGroup.add(pumpBox);

    const rearFinGeo = makeRoundedBox(0.62 * S, 0.028 * S, 0.18 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const rFin = makeMesh(`vat_pump_fin_${f + 1}`, rearFinGeo, matSteel);
        rFin.position.set(0, L.baseH + 0.12 * S + f * 0.10 * S, -0.52 * S);
        animGroup.add(rFin);
    }
    rearFinGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.pumpY, -0.71 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('vat_pump_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.05 * S], [0.068 * S, -0.05 * S], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('vat_pump_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 10. Flanged Pipe Ports (Left Intake -X & Upper Rear Exhaust -Z)
    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.108 * S, 0.036 * S],
        [0.108 * S, 0.18 * S],
        [0.075 * S, 0.18 * S]
    ], 16);
    const portLeft = markNamedPart(makeMesh('vat_pipe_port_left', flangeGeo, matSteel));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-0.50 * S, L.portY, 0);
    animGroup.add(portLeft);

    const portRear = markNamedPart(makeMesh('vat_pipe_port_rear', flangeGeo, matSteel));
    portRear.rotation.x = -Math.PI * 0.5;
    portRear.position.set(0, L.capBotY + 0.08 * S, -0.46 * S);
    animGroup.add(portRear);
    flangeGeo.dispose();

    // 11. Asymmetric Side Nutrient Coolant Manifold, Pressure Gauge & Valve (+X, Structure Knob)
    const manifoldNodes = [];
    if (hasSideManifold) {
        const manH = L.vatH * 0.72 + 0.24 * S;
        const manTankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rManifold, 0],
            [L.rManifold, manH - 0.08 * S],
            [L.rManifold * 0.82, manH - 0.02 * S],
            [0.06 * S, manH],
            [0, manH]
        ], 18));
        const manTank = markNamedPart(makeMesh('vat_side_manifold_tank', manTankGeo, matSteel));
        manTank.position.set(0.58 * S, L.baseH - 0.01 * S, 0.02 * S);
        animGroup.add(manTank);
        manifoldNodes.push(manTank);
        manTankGeo.dispose();

        const manBandGeo = makeLatheProfile([
            [L.rManifold - 0.006 * S, 0],
            [L.rManifold + 0.016 * S, 0],
            [L.rManifold + 0.016 * S, 0.06 * S],
            [L.rManifold - 0.006 * S, 0.06 * S]
        ], 18);
        const manBand = makeMesh('vat_manifold_band', manBandGeo, matTrim);
        manBand.position.set(0.58 * S, L.baseH + manH * 0.48, 0.02 * S);
        animGroup.add(manBand);
        manifoldNodes.push(manBand);
        manBandGeo.dispose();

        const pipeBotGeo = makeTaperedTube([
            [0.44 * S, L.portY, 0.02 * S],
            [0.52 * S, L.portY, 0.02 * S],
            [0.58 * S, L.portY, 0.02 * S]
        ], 0.044 * S, 8, 10);
        const pipeBot = makeMesh('vat_manifold_pipe_bot', pipeBotGeo, matIron);
        pipeBotGeo.dispose();

        const pipeTopGeo = makeTaperedTube([
            [0.58 * S, L.baseH + manH - 0.02 * S, 0.02 * S],
            [0.58 * S, L.capBotY + 0.08 * S, 0.02 * S],
            [0.42 * S, L.capBotY + 0.08 * S, 0.02 * S]
        ], 0.036 * S, 12, 10);
        const pipeTop = makeMesh('vat_manifold_pipe_top', pipeTopGeo, matIron);
        pipeTopGeo.dispose();
        animGroup.add(pipeBot, pipeTop);
        manifoldNodes.push(pipeBot, pipeTop);

        // Circular Pressure Gauge Dial (clipCircle: true + shape: 'circle')
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.095 * S, 0.055 * S],
            [0.085 * S, 0.062 * S],
            [0, 0.062 * S]
        ], 18);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('vat_pressure_gauge_housing', gaugeHousingGeo, matBrass));
        gaugeHousing.position.set(0.58 * S, L.baseH + manH * 0.72, 0.13 * S);
        animGroup.add(gaugeHousing);
        manifoldNodes.push(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGaugeDecal = makeCanvasDecal('mat_vat_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#242930';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.6); ctx2d.stroke();
            ctx2d.strokeStyle = '#181C20';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#181C20';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('BAR', w * 0.36, h * 0.78, w * 0.36);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
        mountSurfaceDecal('vat_pressure_gauge_dial', gaugeHousing, matGaugeDecal, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Side Manual Shutoff Valve Wheel (+X)
        const valveRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
        valveRimGeo.rotateY(Math.PI * 0.5);
        const valveRim = makeMesh('vat_manifold_valve_rim', valveRimGeo, matTrim);
        valveRim.position.set(0.75 * S, L.baseH + manH * 0.30, 0.02 * S);
        valveRimGeo.dispose();
        const valveStemGeo = makeRoundedBox(0.08 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        const valveStem = makeMesh('vat_manifold_valve_stem', valveStemGeo, matBrass);
        valveStem.position.set(0.71 * S, L.baseH + manH * 0.30, 0.02 * S);
        valveStemGeo.dispose();
        animGroup.add(valveRim, valveStem);
        manifoldNodes.push(valveRim, valveStem);
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.68 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.capBotY + 0.08 * S, -0.64 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.capTopY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([basePlinth, lowerSump, consoleBody, pumpBox], { name: 'col_vat_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([vatGlass, upperCap, rotorPivot], { name: 'col_vat_chamber', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (hasSideManifold && manifoldNodes.length > 0) {
        addAutoCollider(manifoldNodes, { name: 'col_vat_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}