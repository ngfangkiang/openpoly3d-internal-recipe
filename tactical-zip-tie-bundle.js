// Asset: tactical_zip_tie_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_zip_tie_bundle',
    name: 'Tactical Zip Tie Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable', 'restraint_gear'],
    sceneTags: ['tactical', 'zip_tie', 'flex_cuff', 'military', 'loot', 'pickup', 'molle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tieCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        loopHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasCarabinerRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Spec Bundle', values: { colorway: 'ranger_olive', accentColor: '', tieCount: 4, loopHeight: 0.44, hasCarabinerRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Concealed Trio', values: { colorway: 'night_ops', accentColor: '', tieCount: 3, loopHeight: 0.34, hasCarabinerRig: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Breacher Pack', values: { colorway: 'coyote_tan', accentColor: '', tieCount: 5, loopHeight: 0.56, hasCarabinerRig: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Beacon Rig', values: { colorway: 'night_ops', accentColor: '#00E5FF', tieCount: 4, loopHeight: 0.46, hasCarabinerRig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rescue High-Vis Strip', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', tieCount: 5, loopHeight: 0.40, hasCarabinerRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_trauma_medkit', 'breaching_charge_pack', 'molle_radio_handset', 'combat_flashbang_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops', 'rescue_amber'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tieCount = clampInt(options.tieCount, 3, 5, 4);
    const loopHeight = clamp(options.loopHeight, 0.34, 0.56, 0.44);
    const hasCarabinerRig = options.hasCarabinerRig !== undefined ? Boolean(options.hasCarabinerRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tieCount, loopHeight, hasCarabinerRig, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        ranger_olive: { tie: '#2F363B', sleeve: '#4A5D3F', boot: '#2B3036', metal: '#9AA6B2', accent: '#D4A24C', glow: '#39FF88', label: 'RGR-04' },
        coyote_tan: { tie: '#D6C29F', sleeve: '#8F714B', boot: '#463829', metal: '#8F9AA6', accent: '#D4A24C', glow: '#FF9E2C', label: 'COY-09' },
        night_ops: { tie: '#252A30', sleeve: '#343B44', boot: '#1D2126', metal: '#788492', accent: '#B8C4D0', glow: '#00E5FF', label: 'OPS-77' },
        rescue_amber: { tie: '#E88B28', sleeve: '#38414B', boot: '#242930', metal: '#B8C4D0', accent: '#FF3B6B', glow: '#FF9E2C', label: 'SAR-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tieCount,
        hasCarabinerRig,
        totalH: loopHeight * S,
        bootH: 0.032 * S,
        sleeveW: (0.140 + (tieCount - 3) * 0.022) * S,
        sleeveH: 0.165 * S,
        sleeveD: 0.088 * S,
        rStrap: 0.0115 * S,
        rHeadW: 0.0165 * S,
        rHeadH: 0.024 * S,
        rHeadD: 0.022 * S,
        rCarabiner: 0.0068 * S,
        rGlowOuter: 0.0155 * S,
        rGlowInner: 0.0105 * S,
        glowH: 0.142 * S,
        rStud: 0.0062 * S,
        rSnap: 0.0095 * S
    });

    const sleeveBaseY = L.bootH - 0.008 * S;
    const sleeveCenterY = sleeveBaseY + L.sleeveH * 0.5;
    const sleeveTopY = sleeveBaseY + L.sleeveH;

    const matTie = makeMat('mat_tie_polymer', 'primary_surface', {
        color: pal.tie, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset
    });
    const matSleeve = makeMat('mat_keeper_cordura', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matBoot = makeMat('mat_keeper_rubber', 'secondary_trim', {
        color: pal.boot, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tactical_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_tactical_brass', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlowCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowShell = makeMat('mat_beacon_shell', 'glass_clear', {
        color: '#E2F6FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matDecal = makeCanvasDecal('mat_keeper_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = '#262B31';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.14);
        ctx.fillStyle = '#1B1F24';
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLEX-CUFF // MK-IV', w * 0.5, h * 0.21, w * 0.80);
        ctx.fillStyle = '#EEF3F7';
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillText(pal.label, w * 0.5, h * 0.52, w * 0.78);
        ctx.fillStyle = '#9AA6B2';
        ctx.font = `bold ${Math.round(h * 0.10)}px monospace`;
        ctx.fillText(`QTY ${tieCount}x  180KG RATED`, w * 0.5, h * 0.78, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tie_polymer) matByName.mat_tie_polymer.color.set(p.tie);
        if (matByName.mat_keeper_cordura) matByName.mat_keeper_cordura.color.set(p.sleeve);
        if (matByName.mat_keeper_rubber) matByName.mat_keeper_rubber.color.set(p.boot);
        if (matByName.mat_tactical_steel) matByName.mat_tactical_steel.color.set(p.metal);
        if (matByName.mat_tactical_brass) matByName.mat_tactical_brass.color.set(p.accent);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.28);
            setNightEmissive(matByName.mat_beacon_core, g, 1.55);
        }
    });

    // 1. Primary Base & Cordura Keeper Sleeve
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW + 0.012 * S, L.bootH, L.sleeveD + 0.012 * S, 0.008 * S, 2, 2.3));
    const bootMesh = markNamedPart(makeMesh('ziptie_keeper_boot', bootGeo, matBoot));
    bootMesh.position.set(0, L.bootH * 0.5, 0);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW, L.sleeveH, L.sleeveD, 0.010 * S, 2, 2.35));
    const sleeveMesh = markNamedPart(makeMesh('ziptie_keeper_sleeve', sleeveGeo, matSleeve));
    sleeveMesh.position.set(0, sleeveCenterY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW + 0.010 * S, 0.020 * S, L.sleeveD + 0.010 * S, 0.005 * S, 2, 2.4));
    const rimMesh = makeMesh('ziptie_keeper_top_rim', rimGeo, matBoot);
    rimMesh.position.set(0, sleeveTopY - 0.004 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. Front Recessed Velcro Spec Patch + Decal
    const patchW = L.sleeveW * 0.76;
    const patchH = L.sleeveH * 0.40;
    const patchD = 0.014 * S;
    const patchGeo = makeRecessedPanel(patchW, patchH, patchD, 0.007 * S, 0.005 * S, 0.002 * S, { face: '+z' });
    const patchMesh = markNamedPart(makeMesh('ziptie_velcro_panel', patchGeo, matBoot));
    patchMesh.position.set(0, sleeveCenterY + 0.018 * S, L.sleeveD * 0.5 + 0.004 * S);
    animGroup.add(patchMesh);
    patchGeo.dispose();

    mountSurfaceDecal('ziptie_spec_decal', patchMesh, matDecal, [patchW * 0.80, patchH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.0022 * S
    });

    // 3. Compression Band, Quick-Release Buckle, Rivets & Status LED Pip
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW + 0.012 * S, 0.024 * S, L.sleeveD + 0.012 * S, 0.004 * S, 2, 2.4));
    const lowerBand = makeMesh('ziptie_compression_band_low', bandGeo, matBoot);
    lowerBand.position.set(0, sleeveBaseY + 0.036 * S, 0);
    animGroup.add(lowerBand);
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const buckleMesh = markNamedPart(makeMesh('ziptie_front_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(0, sleeveBaseY + 0.036 * S, L.sleeveD * 0.5 + 0.011 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const pipMesh = makeMesh('ziptie_status_led_pip', pipGeo, matGlowCore, false);
    pipMesh.position.set(0.014 * S, sleeveBaseY + 0.036 * S, L.sleeveD * 0.5 + 0.020 * S);
    animGroup.add(pipMesh);
    pipGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const [ri, rx, ry] of [
        [1, -L.sleeveW * 0.42, sleeveTopY - 0.004 * S],
        [2, L.sleeveW * 0.42, sleeveTopY - 0.004 * S],
        [3, -L.sleeveW * 0.42, sleeveBaseY + 0.036 * S],
        [4, L.sleeveW * 0.42, sleeveBaseY + 0.036 * S]
    ]) {
        const riv = makeMesh(`ziptie_front_rivet_${ri}`, rivetGeo, matAccent);
        riv.position.set(rx, ry, L.sleeveD * 0.5 + 0.006 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Back-3/4 Polish: MOLLE PALS Webbing, Brass Snaps & Spring-Steel Belt Clip
    const molleVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.sleeveH * 0.84, 0.014 * S, 0.003 * S, 1, 2.3));
    for (const [si, sx] of [[-1, -L.sleeveW * 0.26], [1, L.sleeveW * 0.26]]) {
        const strap = makeMesh(`ziptie_molle_vstrap_${si < 0 ? 'l' : 'r'}`, molleVGeo, matBoot);
        strap.position.set(sx, sleeveCenterY, -L.sleeveD * 0.5 - 0.004 * S);
        animGroup.add(strap);
    }
    molleVGeo.dispose();

    const molleHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW * 0.86, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.3));
    for (const [hi, hy] of [[1, sleeveCenterY + 0.034 * S], [2, sleeveCenterY - 0.028 * S]]) {
        const bar = makeMesh(`ziptie_molle_pals_${hi}`, molleHGeo, matSleeve);
        bar.position.set(0, hy, -L.sleeveD * 0.5 - 0.011 * S);
        animGroup.add(bar);
    }
    molleHGeo.dispose();

    const snapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSnap, 0], [L.rSnap, 0.005 * S], [L.rSnap * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 12));
    for (const [bi, bx] of [[-1, -L.sleeveW * 0.26], [1, L.sleeveW * 0.26]]) {
        const snap = makeMesh(`ziptie_molle_snap_${bi < 0 ? 'l' : 'r'}`, snapGeo, matAccent);
        snap.rotation.x = -Math.PI * 0.5;
        snap.position.set(bx, sleeveBaseY + 0.026 * S, -L.sleeveD * 0.5 - 0.009 * S);
        animGroup.add(snap);
    }
    snapGeo.dispose();

    const clipPts = [
        [0, sleeveTopY - 0.018 * S, -L.sleeveD * 0.5 + 0.006 * S],
        [0, sleeveTopY - 0.010 * S, -L.sleeveD * 0.5 - 0.024 * S],
        [0, sleeveCenterY + 0.005 * S, -L.sleeveD * 0.5 - 0.028 * S],
        [0, sleeveBaseY + 0.045 * S, -L.sleeveD * 0.5 - 0.020 * S],
        [0, sleeveBaseY + 0.032 * S, -L.sleeveD * 0.5 - 0.030 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.010 * S, 12, 6, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, -1] });
    const clipMesh = markNamedPart(makeMesh('ziptie_back_belt_clip', clipGeo, matMetal));
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // 5. Bundled Tactical Zip Ties (Double-Loop Flex-Cuffs + Ratchet Heads + Metal Pawls + Pull-Tails)
    const spanX = (L.sleeveW - 0.044 * S) * 0.5;
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeadW * 2, L.rHeadH, L.rHeadD, 0.004 * S, 2, 2.35));
    const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeadW * 1.15, L.rHeadH * 0.42, 0.008 * S, 0.0015 * S, 1, 2.4));
    const tailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHeadW * 0.92, 0.056 * S, 0.007 * S, 0.002 * S, 1, 2.4, 0.72));

    for (let i = 0; i < L.tieCount; i++) {
        const u = L.tieCount > 1 ? (i / (L.tieCount - 1)) * 2 - 1 : 0;
        const tx = u * spanX;
        const archDrop = Math.abs(u) * 0.018 * S;
        const peakY = L.totalH - archDrop;
        const loopBackZ = -L.sleeveD * 0.24 - (i % 2) * 0.005 * S;
        const loopFwdZ = L.sleeveD * 0.22 + ((i + 1) % 2) * 0.005 * S;
        const microTilt = (rand() - 0.5) * 0.045;
        const headY = sleeveTopY + 0.034 * S - Math.abs(u) * 0.005 * S;

        const loopPts = [
            [tx, sleeveBaseY + 0.04 * S, loopBackZ],
            [tx, sleeveTopY + 0.02 * S, loopBackZ - 0.004 * S],
            [tx + microTilt * 0.14 * S, peakY * 0.74, loopBackZ - 0.018 * S],
            [tx + microTilt * 0.22 * S, peakY, -0.004 * S],
            [tx + microTilt * 0.16 * S, peakY * 0.80, loopFwdZ + 0.016 * S],
            [tx, headY, loopFwdZ],
            [tx, sleeveBaseY + 0.04 * S, loopFwdZ - 0.004 * S]
        ];
        const loopGeo = makeTaperedTube(loopPts, L.rStrap, 18, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] });
        const loopMesh = makeMesh(`ziptie_loop_strap_${i + 1}`, loopGeo, matTie);
        if (i === 0) markNamedPart(loopMesh);
        animGroup.add(loopMesh);
        loopGeo.dispose();

        const headMesh = makeMesh(`ziptie_ratchet_head_${i + 1}`, headGeo, matTie);
        headMesh.position.set(tx, headY, loopFwdZ + 0.003 * S);
        headMesh.rotation.z = microTilt * 0.5;
        if (i === 0) markNamedPart(headMesh);
        animGroup.add(headMesh);

        const pawlMesh = makeMesh(`ziptie_ratchet_pawl_${i + 1}`, pawlGeo, matMetal);
        pawlMesh.position.set(tx, headY + 0.002 * S, loopFwdZ + L.rHeadD * 0.5 + 0.002 * S);
        pawlMesh.rotation.z = microTilt * 0.5;
        animGroup.add(pawlMesh);

        const tailMesh = makeMesh(`ziptie_pull_tail_${i + 1}`, tailGeo, matTie);
        tailMesh.position.set(tx, headY - 0.026 * S, loopFwdZ + 0.018 * S);
        tailMesh.rotation.x = -0.34;
        tailMesh.rotation.z = microTilt * 0.6;
        animGroup.add(tailMesh);
    }
    headGeo.dispose();
    pawlGeo.dispose();
    tailGeo.dispose();

    // 6. Optional Asymmetric Side Rig: +X Tactical Carabiner & -X Chemlight Beacon
    if (L.hasCarabinerRig) {
        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.3));
        const tabMesh = makeMesh('ziptie_carabiner_tab', tabGeo, matBoot);
        tabMesh.position.set(L.sleeveW * 0.5 + 0.008 * S, sleeveTopY - 0.032 * S, 0);
        animGroup.add(tabMesh);
        tabGeo.dispose();

        const cX = L.sleeveW * 0.5 + 0.028 * S;
        const cTopY = sleeveTopY - 0.026 * S;
        const cBotY = Math.max(0.048 * S, sleeveBaseY + 0.022 * S);
        const cPts = [
            [cX - 0.014 * S, cTopY, 0],
            [cX + 0.018 * S, cTopY + 0.004 * S, 0],
            [cX + 0.032 * S, (cTopY + cBotY) * 0.5 + 0.018 * S, 0],
            [cX + 0.030 * S, (cTopY + cBotY) * 0.5 - 0.018 * S, 0],
            [cX + 0.012 * S, cBotY - 0.004 * S, 0],
            [cX - 0.014 * S, cBotY + 0.006 * S, 0]
        ];
        const carGeo = makeTaperedTube(cPts, L.rCarabiner, 18, 8, { closed: true });
        const carMesh = markNamedPart(makeMesh('ziptie_side_carabiner', carGeo, matMetal));
        animGroup.add(carMesh);
        carGeo.dispose();

        const gateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCarabiner * 1.48, 0], [L.rCarabiner * 1.56, 0.018 * S],
            [L.rCarabiner * 1.48, 0.036 * S], [0, 0.036 * S]
        ], 10));
        const gateMesh = makeMesh('ziptie_carabiner_screwgate', gateGeo, matAccent);
        gateMesh.position.set(cX + 0.031 * S, (cTopY + cBotY) * 0.5 - 0.018 * S, 0);
        animGroup.add(gateMesh);
        gateGeo.dispose();

        const glowX = -L.sleeveW * 0.5 - 0.024 * S;
        const glowBotY = sleeveBaseY + 0.022 * S;
        const glowTopY = glowBotY + L.glowH;

        const elLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.3));
        for (const [li, ly] of [[1, glowBotY + L.glowH * 0.28], [2, glowBotY + L.glowH * 0.72]]) {
            const el = makeMesh(`ziptie_beacon_loop_${li}`, elLoopGeo, matBoot);
            el.position.set(-L.sleeveW * 0.5 - 0.012 * S, ly, 0);
            animGroup.add(el);
        }
        elLoopGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rGlowOuter * 1.12, 0], [L.rGlowOuter * 1.16, 0.018 * S],
            [L.rGlowOuter * 0.96, 0.022 * S], [0, 0.022 * S]
        ], 10));
        const botCap = makeMesh('ziptie_beacon_cap_bot', capGeo, matBoot);
        botCap.position.set(glowX, glowBotY, 0);
        animGroup.add(botCap);

        const topCap = makeMesh('ziptie_beacon_cap_top', capGeo, matBoot);
        topCap.position.set(glowX, glowTopY - 0.022 * S, 0);
        animGroup.add(topCap);
        capGeo.dispose();

        const shellGeo = makeLatheProfile([
            [0, glowBotY + 0.016 * S], [L.rGlowOuter, glowBotY + 0.016 * S],
            [L.rGlowOuter, glowTopY - 0.016 * S], [0, glowTopY - 0.016 * S]
        ], 12);
        animGroup.add(markNamedPart(makeMesh('ziptie_beacon_shell', shellGeo, matGlowShell, false)));
        shellGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, glowBotY + 0.024 * S], [L.rGlowInner, glowBotY + 0.024 * S],
            [L.rGlowInner, glowTopY - 0.024 * S], [0, glowTopY - 0.024 * S]
        ], 12);
        const coreMesh = makeMesh('ziptie_beacon_core', coreGeo, matGlowCore, false);
        coreMesh.position.set(glowX, 0, 0);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const shellNode = animGroup.getObjectByName('ziptie_beacon_shell');
        if (shellNode) shellNode.position.set(glowX, 0, 0);

        const eyePts = [
            [glowX - 0.008 * S, glowTopY - 0.002 * S, 0],
            [glowX, glowTopY + 0.014 * S, 0],
            [glowX + 0.008 * S, glowTopY - 0.002 * S, 0]
        ];
        const eyeGeo = makeTaperedTube(eyePts, 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('ziptie_beacon_eyelet', eyeGeo, matAccent));
        eyeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ziptie_bundle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}