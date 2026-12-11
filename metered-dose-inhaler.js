// Asset: metered_dose_inhaler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized L-shaped medical MDI pickup with pressable canister, rear dose counter & removable mouthpiece cap.
// Rig: handheld_showcase | Articulated canister_pivot (prismatic Y) + cap_pivot (prismatic Z) | pickup_center + vfx_muzzle sockets.

export const meta = {
    id: 'metered_dose_inhaler',
    name: 'Metered Dose Inhaler',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'stamina_boost'],
    sceneTags: ['inhaler', 'medical', 'consumable', 'loot', 'pickup', 'health', 'scifi_clinic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'rescue_red', 'mint_relief', 'tactical_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        hasDustCap: { type: 'boolean', group: 'structure', default: true },
        hasDoseCounter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Rescue MDI', values: { colorway: 'clinical_blue', accentColor: '', canisterHeight: 1.0, hasDustCap: true, hasDoseCounter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Inhaler', values: { colorway: 'mint_relief', accentColor: '', canisterHeight: 0.78, hasDustCap: false, hasDoseCounter: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'High-Capacity Med-Boost', values: { colorway: 'rescue_red', accentColor: '', canisterHeight: 1.22, hasDustCap: true, hasDoseCounter: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Tactical Night Stim', values: { colorway: 'tactical_dark', accentColor: '#00E5FF', canisterHeight: 1.06, hasDustCap: true, hasDoseCounter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Uncapped Emergency Spray', values: { colorway: 'rescue_red', accentColor: '#FF9E2C', canisterHeight: 0.92, hasDustCap: false, hasDoseCounter: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit', 'adrenaline_auto_injector', 'portable_oxygen_canister', 'medical_supply_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'rescue_red', 'mint_relief', 'tactical_dark'], 'clinical_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.78, 1.22, 1.0);
    const hasDustCap = options.hasDustCap !== undefined ? Boolean(options.hasDustCap) : true;
    const hasDoseCounter = options.hasDoseCounter !== undefined ? Boolean(options.hasDoseCounter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasDustCap, hasDoseCounter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        clinical_blue: { body: '#2F6FD6', trim: '#EEF5FB', cap: '#1D4B99', rubber: '#3A414A', glow: '#00E5FF', dose: '200' },
        rescue_red: { body: '#C93B4B', trim: '#FFF6E5', cap: '#8F2331', rubber: '#3A414A', glow: '#FF9E2C', dose: '180' },
        mint_relief: { body: '#3B8C5A', trim: '#EEF5FB', cap: '#26633D', rubber: '#3E4750', glow: '#56E39F', dose: '120' },
        tactical_dark: { body: '#3A414A', trim: '#7A828E', cap: '#252B33', rubber: '#20252C', glow: '#00E5FF', dose: '240' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bootW: 0.146 * S,
        bootD: 0.148 * S,
        bootH: 0.256 * S,
        bootZ: -0.032 * S,
        basePadH: 0.016 * S,
        mouthW: 0.128 * S,
        mouthH: 0.104 * S,
        mouthLen: 0.158 * S,
        mouthY: 0.068 * S,
        mouthZ: 0.092 * S,
        mouthFrontZ: 0.171 * S,
        rCanister: 0.056 * S,
        canisterExposeH: 0.128 * S * canisterHeight,
        canisterSeatY: 0.172 * S,
        rNozzle: 0.015 * S,
        capLen: 0.066 * S,
        counterW: 0.088 * S,
        counterH: 0.062 * S,
        counterD: 0.024 * S
    });

    const matBody = makeMat('mat_mdi_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mdi_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.06
    });
    const matCap = makeMat('mat_mdi_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.40, metalness: 0.05
    });
    const matRubber = makeMat('mat_mdi_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matCanister = makeMat('mat_mdi_canister', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mdi_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCavity = makeMat('mat_mdi_cavity', 'secondary_trim', {
        color: '#232931', roughness: 0.88, metalness: 0.03
    });
    const matGlass = makeMat('mat_mdi_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mdi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_mdi_front_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 28);
        ctx.fill();
        ctx.strokeStyle = '#263240';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.5 - 16, 46, 32, 92);
        ctx.fillRect(w * 0.5 - 46, 76, 92, 32);
        ctx.fillStyle = '#1F2937';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MDI-200', w * 0.5, h - 42, w - 56);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.04 });

    const matCounterScreen = makeCanvasDecal('mat_mdi_counter_screen', (ctx, w, h) => {
        ctx.fillStyle = '#18202A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5A6B';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#25313E';
        ctx.fillRect(24, 24, w - 48, h * 0.56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.dose, w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(28, h - 46, (w - 56) * 0.72, 22);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(28 + (w - 56) * 0.74, h - 46, (w - 56) * 0.26, 22);
    }, {
        width: 256, height: 160, roughness: 0.22, metalness: 0.04, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matCanisterLabel = makeCanvasDecal('mat_mdi_canister_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(10, 10, w - 20, h - 20, 16);
        ctx.fill();
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(10, 10, w - 20, 34);
        ctx.fillStyle = '#1F2937';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('100 mcg', w * 0.5, 84, w - 40);
        ctx.fillStyle = '#525964';
        ctx.fillRect(36, 104, w - 72, 8);
        ctx.fillRect(54, 122, w - 108, 8);
    }, { width: 256, height: 160, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mdi_body) matByName.mat_mdi_body.color.set(p.body);
        if (matByName.mat_mdi_trim) matByName.mat_mdi_trim.color.set(p.trim);
        if (matByName.mat_mdi_cap) matByName.mat_mdi_cap.color.set(p.cap);
        if (matByName.mat_mdi_rubber) matByName.mat_mdi_rubber.color.set(p.rubber);
        if (matByName.mat_mdi_glow) {
            matByName.mat_mdi_glow.color.set(g);
            setDayEmissive(matByName.mat_mdi_glow, g, 0.28);
            setNightEmissive(matByName.mat_mdi_glow, g, 1.35);
        }
        if (matByName.mat_mdi_counter_screen) {
            setDayEmissive(matByName.mat_mdi_counter_screen, g, 0.12);
            setNightEmissive(matByName.mat_mdi_counter_screen, g, 0.95);
        }
    });

    // --- 1. Primary L-Shaped Actuator Boot ---
    const basePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 0.92, L.basePadH, L.bootD * 0.94, 0.008 * S, 2, 2.3));
    const basePad = makeMesh('mdi_base_foot_pad', basePadGeo, matRubber);
    basePad.position.set(0, L.basePadH * 0.5, L.bootZ + 0.006 * S);
    animGroup.add(basePad);
    basePadGeo.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.032 * S, 3, 2.35, 1.04));
    const bootBody = markNamedPart(makeMesh('mdi_actuator_boot', bootGeo, matBody));
    bootBody.position.set(0, L.basePadH * 0.6 + L.bootH * 0.5, L.bootZ);
    animGroup.add(bootBody);
    bootGeo.dispose();

    const bootTopY = L.basePadH * 0.6 + L.bootH;

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.07, 0.028 * S, L.bootD * 1.07, 0.014 * S, 2, 2.3));
    const topCollar = makeMesh('mdi_top_collar', topCollarGeo, matTrim);
    topCollar.position.set(0, bootTopY - 0.006 * S, L.bootZ);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.04, 0.018 * S, L.bootD * 1.04, 0.008 * S, 2, 2.2));
    const midBand = makeMesh('mdi_waist_trim_band', midBandGeo, matTrim);
    midBand.position.set(0, L.mouthY + L.mouthH * 0.62, L.bootZ);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const wellRimGeo = makeLatheProfile([
        [0, bootTopY - 0.016 * S], [L.rCanister * 1.18, bootTopY - 0.016 * S],
        [L.rCanister * 1.18, bootTopY + 0.010 * S], [L.rCanister * 1.04, bootTopY + 0.010 * S],
        [L.rCanister * 1.04, bootTopY - 0.006 * S], [0, bootTopY - 0.006 * S]
    ], 18);
    const wellRim = makeMesh('mdi_canister_well_rim', wellRimGeo, matCavity);
    wellRim.position.set(0, 0, L.bootZ);
    animGroup.add(wellRim);
    wellRimGeo.dispose();

    // Side ergonomic contour bolsters
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const ribGeo = makeRoundedBox(0.016 * S, L.bootH * 0.56, 0.046 * S, 0.007 * S, 2, 2.3);
        const rib = makeMesh(`mdi_side_bolster_${sideTag}`, ribGeo, matTrim);
        rib.position.set(sgn * (L.bootW * 0.5 + 0.002 * S), L.basePadH + L.bootH * 0.52, L.bootZ + 0.004 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Rear tactile rubber grip spine + horizontal ribs (back_34 detail)
    const rearSpineGeo = makeRoundedBox(L.bootW * 0.62, L.bootH * 0.52, 0.018 * S, 0.007 * S, 2, 2.3);
    const rearSpine = makeMesh('mdi_rear_grip_spine', rearSpineGeo, matRubber);
    rearSpine.position.set(0, L.basePadH + L.bootH * 0.34, L.bootZ - L.bootD * 0.5 - 0.002 * S);
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const gRibGeo = makeRoundedBox(L.bootW * 0.54, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.2);
        const gRib = makeMesh(`mdi_rear_grip_rib_${i + 1}`, gRibGeo, matCap);
        gRib.position.set(0, L.basePadH + 0.036 * S + i * 0.026 * S, L.bootZ - L.bootD * 0.5 - 0.009 * S);
        animGroup.add(gRib);
        gRibGeo.dispose();
    }

    // Front medical cross badge decal on upper vertical boot
    mountSurfaceDecal('mdi_front_badge_decal', bootBody, matFrontBadge, [0.072 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.044 * S]
    });

    // --- 2. Forward Mouthpiece Duct & Internal Spray Nozzle ---
    const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.06, L.mouthH * 1.08, 0.076 * S, 0.024 * S, 2, 2.3));
    const elbow = makeMesh('mdi_elbow_gusset', elbowGeo, matBody);
    elbow.position.set(0, L.mouthY + 0.004 * S, L.bootZ + L.bootD * 0.44);
    animGroup.add(elbow);
    elbowGeo.dispose();

    const mouthGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.mouthW, L.mouthH, L.mouthLen, 0.016 * S, 0.056 * S, 0.014 * S, { upAxis: '+z' }
    ));
    const mouthDuct = markNamedPart(makeMesh('mdi_mouthpiece_duct', mouthGeo, matBody));
    mouthDuct.position.set(0, L.mouthY, L.mouthZ);
    animGroup.add(mouthDuct);
    mouthGeo.dispose();

    const mouthLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.05, L.mouthH * 1.05, 0.018 * S, 0.008 * S, 2, 2.25));
    const mouthLip = makeMesh('mdi_mouthpiece_flange', mouthLipGeo, matTrim);
    mouthLip.position.set(0, L.mouthY, L.mouthZ - 0.036 * S);
    animGroup.add(mouthLip);
    mouthLipGeo.dispose();

    const chamberBackGeo = makeRoundedBox(L.mouthW - 0.034 * S, L.mouthH - 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const chamberBack = makeMesh('mdi_mouthpiece_cavity_back', chamberBackGeo, matCavity);
    chamberBack.position.set(0, L.mouthY, L.mouthFrontZ - 0.050 * S);
    animGroup.add(chamberBack);
    chamberBackGeo.dispose();

    const nozzleBaseGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 1.35, 0], [L.rNozzle * 1.10, 0.028 * S], [L.rNozzle * 0.65, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const nozzleBase = makeMesh('mdi_spray_nozzle_stem', nozzleBaseGeo, matBrass);
    nozzleBase.rotation.x = Math.PI * 0.5;
    nozzleBase.position.set(0, L.mouthY, L.mouthFrontZ - 0.048 * S);
    animGroup.add(nozzleBase);
    nozzleBaseGeo.dispose();

    // --- 3. Articulated Pressurized Aluminum Canister (Prismatic Y Slide) ---
    const canisterPivot = mountPivotAtLocal('canister_pivot', animGroup, [0, L.canisterSeatY, L.bootZ], {
        role: 'canister_press', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.032 * S, 0] }, defaultOpenRatio: 0
    });
    const canisterOffset = makeOffsetGroup(canisterPivot, 'canister_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const canTotalH = (bootTopY - L.canisterSeatY) + L.canisterExposeH;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCanister * 0.88, 0], [L.rCanister, 0.016 * S],
        [L.rCanister, canTotalH - 0.022 * S], [L.rCanister * 0.94, canTotalH - 0.006 * S],
        [L.rCanister * 0.76, canTotalH], [0, canTotalH]
    ], 22));
    const canisterMesh = markNamedPart(makeMesh('mdi_pressurized_canister', canGeo, matCanister));
    canisterOffset.add(canisterMesh);
    canGeo.dispose();

    const crimpY = bootTopY - L.canisterSeatY + 0.014 * S;
    const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCanister * 0.96, crimpY], [L.rCanister * 1.08, crimpY + 0.004 * S],
        [L.rCanister * 1.08, crimpY + 0.016 * S], [L.rCanister * 0.96, crimpY + 0.020 * S]
    ], 20));
    canisterOffset.add(makeMesh('mdi_canister_crimp_ring', crimpGeo, matBrass));
    crimpGeo.dispose();

    const glowRingY = crimpY + 0.026 * S;
    const glowRingGeo = makeLatheProfile([
        [L.rCanister * 0.97, glowRingY], [L.rCanister * 1.05, glowRingY + 0.003 * S],
        [L.rCanister * 1.05, glowRingY + 0.012 * S], [L.rCanister * 0.97, glowRingY + 0.015 * S]
    ], 20);
    canisterOffset.add(makeMesh('mdi_canister_status_ring', glowRingGeo, matGlow, false));
    glowRingGeo.dispose();

    // Top-down press thumb rim & tactile dimple
    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, canTotalH - 0.004 * S], [L.rCanister * 0.84, canTotalH - 0.004 * S],
        [L.rCanister * 0.88, canTotalH + 0.010 * S], [L.rCanister * 0.64, canTotalH + 0.012 * S],
        [L.rCanister * 0.56, canTotalH + 0.002 * S], [0, canTotalH + 0.002 * S]
    ], 20));
    canisterOffset.add(makeMesh('mdi_canister_press_rim', topRimGeo, matTrim));
    topRimGeo.dispose();

    const dimpleGeo = new THREE.SphereGeometry(L.rCanister * 0.24, 12, 8);
    const dimple = makeMesh('mdi_canister_thumb_pip', dimpleGeo, matBody);
    dimple.scale.set(1, 0.35, 1);
    dimple.position.set(0, canTotalH + 0.005 * S, 0);
    canisterOffset.add(dimple);
    dimpleGeo.dispose();

    mountSurfaceDecal('mdi_canister_dosage_label', canisterMesh, matCanisterLabel, [0.068 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, (canTotalH * 0.5) - (canTotalH - 0.048 * S)]
    });

    // --- 4. Optional Protective Mouthpiece Dust Cap (Prismatic Z Pull-Off) ---
    if (hasDustCap) {
        const capPivot = mountPivotAtLocal('cap_pivot', animGroup, [0, L.mouthY, L.mouthFrontZ - 0.010 * S], {
            role: 'mouthpiece_cap', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, 0.075 * S] }, defaultOpenRatio: 0
        });
        const capOffset = makeOffsetGroup(capPivot, 'cap_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const capShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.mouthW * 1.12, L.mouthH * 1.12, L.capLen, 0.018 * S, 3, 2.35
        ));
        const capShell = markNamedPart(makeMesh('mdi_mouthpiece_cap', capShellGeo, matCap));
        capShell.position.set(0, 0, L.capLen * 0.34);
        capOffset.add(capShell);
        capShellGeo.dispose();

        const capRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.mouthW * 1.16, L.mouthH * 1.16, 0.014 * S, 0.006 * S, 2, 2.2
        ));
        const capRim = makeMesh('mdi_cap_collar_rim', capRimGeo, matTrim);
        capRim.position.set(0, 0, 0.002 * S);
        capOffset.add(capRim);
        capRimGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tabGeo = makeRoundedBox(0.016 * S, L.mouthH * 0.54, 0.032 * S, 0.006 * S, 2, 2.2);
            const tab = makeMesh(`mdi_cap_grip_tab_${sgn > 0 ? 'l' : 'r'}`, tabGeo, matRubber);
            tab.position.set(sgn * (L.mouthW * 0.56 + 0.003 * S), 0, L.capLen * 0.28);
            capOffset.add(tab);
            tabGeo.dispose();
        }

        const capBadgeGeo = makeRoundedBox(L.mouthW * 0.52, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.2);
        const capBadge = makeMesh('mdi_cap_front_bar', capBadgeGeo, matTrim);
        capBadge.position.set(0, 0, L.capLen * 0.84 + 0.003 * S);
        capOffset.add(capBadge);
        capBadgeGeo.dispose();

        // Flexible tether strap curving underneath mouthpiece (stays above y = 0.010 * S)
        const tetherPts = [
            [0, -L.mouthH * 0.52, 0.008 * S],
            [0, -L.mouthH * 0.56, -0.022 * S],
            [0, -L.mouthH * 0.52, -0.058 * S]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.007 * S, 8, 6, { profile: 'strap', aspect: 2.0 });
        capOffset.add(makeMesh('mdi_cap_tether_strap', tetherGeo, matRubber));
        tetherGeo.dispose();
    }

    // --- 5. Optional Rear Mechanical Dose Counter & Lanyard Loop ---
    if (hasDoseCounter) {
        const counterY = bootTopY - 0.056 * S;
        const counterZ = L.bootZ - L.bootD * 0.5 - L.counterD * 0.36;

        const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.counterW, L.counterH, L.counterD, 0.010 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }
        ));
        const bezelMesh = markNamedPart(makeMesh('mdi_dose_counter_bezel', bezelGeo, matTrim));
        bezelMesh.position.set(0, counterY, counterZ);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        mountSurfaceDecal('mdi_dose_counter_decal', bezelMesh, matCounterScreen, [L.counterW - 0.024 * S, L.counterH - 0.024 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0025
        });

        const lensGeo = makeRoundedBox(L.counterW - 0.020 * S, L.counterH - 0.020 * S, 0.005 * S, 0.002 * S, 1, 2.2);
        const lens = makeMesh('mdi_dose_counter_lens', lensGeo, matGlass, false);
        lens.position.set(0, counterY, counterZ - L.counterD * 0.5 + 0.004 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const led = makeMesh('mdi_dose_status_led', ledGeo, matGlow, false);
        led.position.set(L.counterW * 0.34, counterY + L.counterH * 0.5 + 0.005 * S, counterZ - 0.002 * S);
        animGroup.add(led);
        ledGeo.dispose();

        // Asymmetric upper-left lanyard eyelet loop (hero asymmetry + silhouette polish)
        const loopPts = [
            [L.bootW * 0.46, bootTopY - 0.018 * S, L.bootZ - 0.018 * S],
            [L.bootW * 0.64, bootTopY - 0.022 * S, L.bootZ - 0.032 * S],
            [L.bootW * 0.64, bootTopY - 0.048 * S, L.bootZ - 0.032 * S],
            [L.bootW * 0.46, bootTopY - 0.052 * S, L.bootZ - 0.018 * S]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.0075 * S, 10, 8, { profile: 'round' });
        animGroup.add(makeMesh('mdi_lanyard_eyelet', loopGeo, matBrass));
        loopGeo.dispose();
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.bootH * 0.52, L.bootZ + 0.032 * S], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_muzzle', animGroup, [0, L.mouthY, L.mouthFrontZ + (hasDustCap ? L.capLen * 0.85 : 0.012 * S)], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_mdi_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}