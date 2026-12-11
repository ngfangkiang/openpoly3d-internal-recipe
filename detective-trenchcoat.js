// Asset: detective_trenchcoat | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Description: A classic double-breasted detective trench coat with a high-propped collar, asymmetric shoulder flap, cinched buckled waist belt, and realistic hanging cloth folds. Fits bipedal characters perfectly with custom host-envelope clearances.

export const meta = {
    id: 'detective_trenchcoat',
    name: 'Classic Detective Trench Coat',
    pack: 'detective_mystery_pack',
    archetype: 'wearable_accessory',
    rigClass: 'static_diorama', // Main anchor is static but structure conforms to humanoid skeleton
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'customizable_colorway'],
    sceneTags: ['wearable', 'detective', 'mystery', 'clothing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_tan', options: ['classic_tan', 'noir_black', 'inspector_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasCollarGlow: { type: 'boolean', group: 'state', default: false },
        coatLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Investigator', values: { colorway: 'classic_tan', accentColor: '', fitClearance: 1.0, pauldronsTier: 1, hasCollarGlow: false, coatLength: 1.0, scale: 1.0 } },
        compact_min: { label: 'Agile Sleuth', values: { colorway: 'inspector_gray', accentColor: '', fitClearance: 0.90, pauldronsTier: 1, hasCollarGlow: false, coatLength: 0.85, scale: 0.85 } },
        grand_max: { label: 'Heavy Guard Coat', values: { colorway: 'noir_black', accentColor: '', fitClearance: 1.15, pauldronsTier: 3, hasCollarGlow: false, coatLength: 1.20, scale: 1.2 } },
        night_or_state: { label: 'Neon Cyber Noir', values: { colorway: 'noir_black', accentColor: '#00E5FF', fitClearance: 1.0, pauldronsTier: 2, hasCollarGlow: true, coatLength: 1.0, scale: 1.0 } },
        alt_silhouette: { label: 'Dusted Outcast', values: { colorway: 'classic_tan', accentColor: '#FF9E2C', fitClearance: 1.05, pauldronsTier: 1, hasCollarGlow: false, coatLength: 1.15, scale: 1.0 } }
    },
    relatedAssets: ['sleuth_magnifying_glass', 'detective_fedora_hat', 'classic_revolver_prop', 'cyber_evidence_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeOffsetGroup,
        evalWearableClearance, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeSubdividedSheet, bindAutoSkinByAxis, makeTaperedTube,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter parsing & initialization
    const colorway = pick(options.colorway, ['classic_tan', 'noir_black', 'inspector_gray'], 'classic_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fitClearance = clamp(options.fitClearance, 0.90, 1.15, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasCollarGlow = Boolean(options.hasCollarGlow);
    const coatLength = clamp(options.coatLength, 0.85, 1.20, 1.0);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, pauldronsTier, hasCollarGlow, coatLength, scale: S });

    const PALETTES = {
        classic_tan: { primary: '#C29B6D', trim: '#5A3A22', hardware: '#D4A24C', lining: '#8E6743', glow: '#FF9E2C' },
        noir_black: { primary: '#252528', trim: '#141416', hardware: '#8E99A8', lining: '#1C1C1F', glow: '#00E5FF' },
        inspector_gray: { primary: '#5D6470', trim: '#2E333B', hardware: '#B8C4D0', lining: '#464C57', glow: '#FF3B6B' }
    };

    const pal = PALETTES[colorway] || PALETTES.classic_tan;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Dynamic Host clearance metrics
    const clr = evalWearableClearance('cape_gear', { fitClearance, pauldronsTier });

    // 2. Strict Layout definitions
    const L = strictLayout({
        S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S,
        torsoD: 0.24 * S,
        coatH: 0.48 * S * coatLength,
        sleeveLen: 0.38 * S,
        collarH: 0.10 * S,
        beltW: 0.05 * S,
        lapelW: 0.08 * S,
        buttonSize: 0.012 * S,
        pauldronScale: pauldronsTier * 0.035 * S
    });

    // 3. Materials
    const matCoat = makeMat('mat_coat_fabric', 'primary_surface', { color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_coat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.65, metalness: 0.05, microKind: 'leather' });
    const matHardware = makeMat('mat_coat_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matLining = makeMat('mat_coat_lining', 'cloth_accent', { color: pal.lining, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matGlow = makeMat('mat_coat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: hasCollarGlow ? 1.45 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_tan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coat_fabric) matByName.mat_coat_fabric.color.set(p.primary);
        if (matByName.mat_coat_trim) matByName.mat_coat_trim.color.set(p.trim);
        if (matByName.mat_coat_hardware) matByName.mat_coat_hardware.color.set(p.hardware);
        if (matByName.mat_coat_lining) matByName.mat_coat_lining.color.set(p.lining);
        if (matByName.mat_coat_glow) {
            matByName.mat_coat_glow.color.set(g);
            setDayEmissive(matByName.mat_coat_glow, g, 0.05);
            setNightEmissive(matByName.mat_coat_glow, g, 1.45);
        }
    });

    // 4. Primary & Secondary Geometry construction
    const group = makeOffsetGroup(animGroup, 'detective_coat_root', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // Build conformed torso shell spec to snap fabric seamlessly
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth: fitClearance });

    // A. The Double-Breasted Overcoat Body Shell
    const garmentGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.10, L.torsoH * 0.95, {
        clearance: 0.016 * S * fitClearance,
        thickness: 0.014 * S,
        hemFlare: 0.035 * S
    });
    const mainCoatShell = makeMesh('coat_torso_shell', garmentGeo, matCoat);
    group.add(mainCoatShell);

    // B. Bottom Flared Skirt (Split at the back for standard trench run posture)
    const skirtLeftGeo = makeSubdividedSheet(L.torsoW * 0.52, L.coatH, 0.012 * S, {
        segX: 6, segY: 8,
        topWidthRatio: 0.88, bottomWidthRatio: 1.15,
        curveZ: -0.012 * S, wrapCurvX: 1.2
    });
    const skirtRightGeo = makeSubdividedSheet(L.torsoW * 0.52, L.coatH, 0.012 * S, {
        segX: 6, segY: 8,
        topWidthRatio: 0.88, bottomWidthRatio: 1.15,
        curveZ: -0.012 * S, wrapCurvX: -1.2
    });

    const skirtLeftMesh = makeMesh('coat_skirt_l', skirtLeftGeo, matCoat);
    skirtLeftMesh.position.set(-L.torsoW * 0.22, -L.coatH * 0.5 + 0.02 * S, -0.01 * S);
    skirtLeftMesh.rotation.set(0.04, 0.05, 0.08);
    group.add(skirtLeftMesh);

    const skirtRightMesh = makeMesh('coat_skirt_r', skirtRightGeo, matCoat);
    skirtRightMesh.position.set(L.torsoW * 0.22, -L.coatH * 0.5 + 0.02 * S, -0.01 * S);
    skirtRightMesh.rotation.set(0.04, -0.05, -0.08);
    group.add(skirtRightMesh);

    // C. The Cinched Waist Belt & Buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.42 + L.beltW, {
        overOuterGarment: true,
        thickness: 0.015 * S
    });
    const beltMesh = makeMesh('coat_waist_belt', beltGeo, matTrim);
    group.add(beltMesh);

    // Metal Buckle centered on the front
    const bucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.065 * S, 0.052 * S, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.1 });
    const buckleMesh = makeMesh('coat_belt_buckle', buckleGeo, matHardware);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    group.add(buckleMesh);

    // D. High Upright Prop Collar
    const collarPoints = [
        new THREE.Vector3(-L.torsoW * 0.24, L.torsoH * 0.94, -L.torsoD * 0.38),
        new THREE.Vector3(-L.torsoW * 0.28, L.torsoH * 0.94 + L.collarH, -L.torsoD * 0.32),
        new THREE.Vector3(0, L.torsoH * 0.95 + L.collarH * 1.15, -L.torsoD * 0.44),
        new THREE.Vector3(L.torsoW * 0.28, L.torsoH * 0.94 + L.collarH, -L.torsoD * 0.32),
        new THREE.Vector3(L.torsoW * 0.24, L.torsoH * 0.94, -L.torsoD * 0.38)
    ];
    const collarRig = makeSkinnedTube('coat_collar_tube', collarPoints, [0.015 * S, 0.016 * S, 0.015 * S], matTrim, {
        boneCount: 4, parent: group, pinRoot: true
    });
    if (collarRig.mesh) {
        collarRig.mesh.receiveShadow = false;
    }

    // Glow stitch accent on the rim of the high collar
    if (hasCollarGlow) {
        const glowLinePoints = [
            new THREE.Vector3(-L.torsoW * 0.26, L.torsoH * 0.94 + L.collarH * 0.85, -L.torsoD * 0.32),
            new THREE.Vector3(0, L.torsoH * 0.95 + L.collarH * 1.05, -L.torsoD * 0.42),
            new THREE.Vector3(L.torsoW * 0.26, L.torsoH * 0.94 + L.collarH * 0.85, -L.torsoD * 0.32)
        ];
        const collarGlowMesh = makeTaperedTube(glowLinePoints, 0.005 * S, 4, 6, { profile: 'round' });
        group.add(makeMesh('coat_collar_glow', collarGlowMesh, matGlow));
    }

    // E. Left & Right Lapels (Double-Breasted foldover)
    const lapelPointsL = [
        [0, 0],
        [-L.lapelW, L.torsoH * 0.15],
        [-L.lapelW * 1.3, L.torsoH * 0.32],
        [-L.lapelW * 0.4, L.torsoH * 0.44],
        [0, L.torsoH * 0.44]
    ].map(p => new THREE.Vector2(p[0], p[1]));
    
    const lapelPointsR = [
        [0, 0],
        [L.lapelW, L.torsoH * 0.15],
        [L.lapelW * 1.3, L.torsoH * 0.32],
        [L.lapelW * 0.4, L.torsoH * 0.44],
        [0, L.torsoH * 0.44]
    ].map(p => new THREE.Vector2(p[0], p[1]));

    const lapelGeoL = makeBeveledExtrude(lapelPointsL, 0.008 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const lapelMeshL = makeMesh('coat_lapel_l', lapelGeoL, matTrim);
    lapelMeshL.position.set(-L.torsoW * 0.15, L.torsoH * 0.50, L.torsoD * 0.48);
    lapelMeshL.rotation.set(0.08, -0.15, -0.05);
    group.add(lapelMeshL);

    const lapelGeoR = makeBeveledExtrude(lapelPointsR, 0.008 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const lapelMeshR = makeMesh('coat_lapel_r', lapelGeoR, matTrim);
    lapelMeshR.position.set(L.torsoW * 0.15, L.torsoH * 0.50, L.torsoD * 0.48);
    lapelMeshR.rotation.set(0.08, 0.15, 0.05);
    group.add(lapelMeshR);

    // F. Double-Breasted Buttons (Asymmetric classic grid layout)
    const buttonGeo = makeRoundedBox(L.buttonSize * 2, L.buttonSize * 2, 0.008 * S, 0.004 * S, { segments: 1, smoothness: 2.0 });
    const buttonLevelsY = [L.torsoH * 0.55, L.torsoH * 0.68, L.torsoH * 0.81];
    
    buttonLevelsY.forEach((y, idx) => {
        // Left Column of Buttons
        const bPosL = torsoSpec.evalOuterSurfaceAt(y, -0.22, 0.004 * S);
        const btnL = makeMesh(`coat_button_l_${idx}`, buttonGeo, matHardware);
        btnL.position.set(bPosL[0], bPosL[1], bPosL[2]);
        btnL.rotation.y = -0.22;
        group.add(btnL);

        // Right Column of Buttons
        const bPosR = torsoSpec.evalOuterSurfaceAt(y, 0.22, 0.004 * S);
        const btnR = makeMesh(`coat_button_r_${idx}`, buttonGeo, matHardware);
        btnR.position.set(bPosR[0], bPosR[1], bPosR[2]);
        btnR.rotation.y = 0.22;
        group.add(btnR);
    });

    // G. Asymmetric Shoulder Storm Flap (Gun Flap / Storm Guard on the Right Shoulder)
    const stormFlapPoints = [
        [0, 0],
        [L.torsoW * 0.35, -L.torsoH * 0.04],
        [L.torsoW * 0.42, -L.torsoH * 0.18],
        [0, -L.torsoH * 0.22]
    ].map(p => new THREE.Vector2(p[0], p[1]));

    const stormFlapGeo = makeBeveledExtrude(stormFlapPoints, 0.008 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const stormFlapMesh = makeMesh('coat_storm_flap', stormFlapGeo, matCoat);
    stormFlapMesh.position.set(L.torsoW * 0.05, L.torsoH * 0.90, L.torsoD * 0.48);
    stormFlapMesh.rotation.set(0.12, 0.18, -0.05);
    group.add(stormFlapMesh);

    // Minor design button holding the storm flap edge down
    const flapButton = makeMesh('coat_storm_flap_button', buttonGeo, matHardware);
    flapButton.position.set(L.torsoW * 0.38, L.torsoH * 0.76, L.torsoD * 0.48);
    group.add(flapButton);

    // H. Sleeves cuffs (Conformed Limb Cuffs)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const cuffGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.02 * S, { segments: 2, smoothness: 2.2 });
        const cuffMesh = makeMesh(`coat_cuff_${side}`, cuffGeo, matTrim);
        cuffMesh.position.set(sgn * L.torsoW * 0.65, L.torsoH * 0.40, L.torsoD * 0.10);
        cuffMesh.rotation.set(0, 0, sgn * 0.15);
        group.add(cuffMesh);
    }

    // 5. Colliders & Sockets
    addAutoCollider(group, { name: 'col_detective_trenchcoat', type: 'capsule', parentNode: group, layer: 'equipment' });

    // Back Accessory attach point for Quiver or Backpack overlays
    addSocket('back_overlay', group, [0, L.torsoH * 0.65, -L.torsoD * 0.55], [0, Math.PI, 0], {
        accepts: ['backpack', 'ammo_quiver'],
        envelope: { buildWidth: fitClearance, pauldronsTier, shoulderHalfW: L.torsoW * 0.58, chestDepth: L.torsoD }
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            coatHeight: Number((L.torsoH + L.coatH).toFixed(4)),
            waistBeltWidth: Number(L.beltW.toFixed(4)),
            collarHeight: Number(L.collarH.toFixed(4)),
            sleeveLength: Number(L.sleeveLen.toFixed(4))
        }
    });
}