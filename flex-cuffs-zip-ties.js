// Asset: flex_cuffs_zip_ties | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Twin-Loop Flex Cuffs & Bundled Utility Zip Ties (loot_pickup · handheld_showcase)
export const meta = {
    id: 'flex_cuffs_zip_ties',
    name: 'Tactical Flex Cuffs & Zip Ties',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_restraint', 'utility_fastener'],
    sceneTags: ['flex_cuffs', 'zip_ties', 'tactical', 'restraint', 'loot', 'pickup', 'utility', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'safety_yellow', 'police_white', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 },
        hasSpareBundle: { type: 'boolean', group: 'structure', default: true },
        hasIdTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Black Kit',
            values: { colorway: 'tactical_black', accentColor: '', loopSize: 1.0, hasSpareBundle: true, hasIdTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact White Pair',
            values: { colorway: 'police_white', accentColor: '', loopSize: 0.80, hasSpareBundle: false, hasIdTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hi-Vis Rig',
            values: { colorway: 'safety_yellow', accentColor: '', loopSize: 1.20, hasSpareBundle: true, hasIdTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Ops Locator',
            values: { colorway: 'tactical_black', accentColor: '#00E5FF', loopSize: 1.05, hasSpareBundle: true, hasIdTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Orange Solo',
            values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', loopSize: 0.95, hasSpareBundle: false, hasIdTag: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_utility_belt', 'evidence_kit_tray', 'heavy_padlock_chain', 'emergency_rescue_medkit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_black', 'safety_yellow', 'police_white', 'rescue_orange'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopSize = clamp(options.loopSize, 0.80, 1.20, 1.0);
    const hasSpareBundle = options.hasSpareBundle !== undefined ? Boolean(options.hasSpareBundle) : true;
    const hasIdTag = options.hasIdTag !== undefined ? Boolean(options.hasIdTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, loopSize, hasSpareBundle, hasIdTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'uncommon',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { strap: '#353B45', hub: '#262B33', spare: '#464F5C', rubber: '#1F2329', metal: '#B8C4D0', tag: '#EAE2D0', glow: '#00E5FF' },
        safety_yellow:  { strap: '#E8B923', hub: '#343A42', spare: '#D9A81A', rubber: '#262A30', metal: '#C2CDD8', tag: '#FFF6E5', glow: '#FF9E2C' },
        police_white:   { strap: '#E8EEF5', hub: '#3E4856', spare: '#D5DEE8', rubber: '#2B313B', metal: '#B8C4D0', tag: '#F5EFE2', glow: '#2F81F7' },
        rescue_orange:  { strap: '#E86A28', hub: '#30363F', spare: '#D65A1E', rubber: '#242930', metal: '#C4CFD9', tag: '#FFF4E0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        loopSize,
        hubW: 0.118 * S,
        hubH: 0.076 * S,
        hubD: 0.056 * S,
        rLoop: 0.088 * S * loopSize,
        rStrap: 0.0044 * S,
        rTail: 0.0038 * S,
        rPullRing: 0.022 * S,
        rRivet: 0.0052 * S,
        rTie: 0.0032 * S,
        rCarabiner: 0.0046 * S,
        tagW: 0.064 * S,
        tagH: 0.044 * S,
        tagD: 0.007 * S,
        bundleZ: -(0.028 + 0.032) * S
    });

    const matStrap = makeMat('mat_cuff_strap', 'primary_surface', {
        color: pal.strap, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matHub = makeMat('mat_cuff_hub', 'secondary_trim', {
        color: pal.hub, roughness: 0.70, metalness: 0.04, microKind: 'panel_lines'
    });
    const matSpare = makeMat('mat_spare_ties', 'primary_surface', {
        color: pal.spare, roughness: 0.46, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_keeper_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.84, metalness: 0.0, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTag = makeMat('mat_id_tag', 'secondary_trim', {
        color: pal.tag, roughness: 0.66, metalness: 0.0
    });
    const matGlow = makeMat('mat_night_locator', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cuff_strap) matByName.mat_cuff_strap.color.set(p.strap);
        if (matByName.mat_cuff_hub) matByName.mat_cuff_hub.color.set(p.hub);
        if (matByName.mat_spare_ties) matByName.mat_spare_ties.color.set(p.spare);
        if (matByName.mat_keeper_rubber) matByName.mat_keeper_rubber.color.set(p.rubber);
        if (matByName.mat_id_tag) matByName.mat_id_tag.color.set(p.tag);
        if (matByName.mat_night_locator) {
            matByName.mat_night_locator.color.set(g);
            setDayEmissive(matByName.mat_night_locator, g, 0.25);
            setNightEmissive(matByName.mat_night_locator, g, 1.35);
        }
    });

    // ---- 1. Central Twin-Ratchet Locking Hub (Primary Anchor resting flat on y = 0) ----
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.011 * S, 2, 2.35));
    const hubMesh = markNamedPart(makeMesh('cuff_lock_block', hubGeo, matHub));
    hubMesh.position.set(0, L.hubH * 0.5, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const bezelFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hubW * 0.80, L.hubH * 0.72, 0.012 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '+z' }));
    const bezelFront = makeMesh('cuff_hub_bezel_front', bezelFrontGeo, matHub);
    bezelFront.position.set(0, L.hubH * 0.50, L.hubD * 0.5 + 0.002 * S);
    animGroup.add(bezelFront);
    bezelFrontGeo.dispose();

    const bezelBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hubW * 0.80, L.hubH * 0.72, 0.012 * S, 0.008 * S, 0.005 * S, 0.002 * S, { upAxis: '-z' }));
    const bezelBack = makeMesh('cuff_hub_bezel_back', bezelBackGeo, matHub);
    bezelBack.position.set(0, L.hubH * 0.50, -L.hubD * 0.5 - 0.002 * S);
    animGroup.add(bezelBack);
    bezelBackGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.hubH * 1.08, L.hubD * 1.08, 0.005 * S, 2, 2.4));
    const bridgeMesh = makeMesh('cuff_hub_bridge', bridgeGeo, matRubber);
    bridgeMesh.position.set(0, L.hubH * 0.52, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.036 * S, 0.004 * S, 1, 2.3));
    const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.022 * S, 0.0025 * S, 1, 2.4));
    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const collar = makeMesh(`cuff_slot_collar_${tag}`, collarGeo, matHub);
        collar.position.set(sgn * L.hubW * 0.28, L.hubH + 0.004 * S, 0);
        animGroup.add(collar);

        const pawl = makeMesh(`cuff_pawl_${tag}`, pawlGeo, matMetal);
        pawl.position.set(sgn * L.hubW * 0.28, L.hubH * 0.74, L.hubD * 0.44);
        animGroup.add(pawl);
    }
    collarGeo.dispose();
    pawlGeo.dispose();

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.003 * S], [L.rRivet * 0.65, 0.0055 * S], [0, 0.0055 * S]
    ], 10);
    for (const [idx, rx, ry] of [
        [1, -L.hubW * 0.38, L.hubH * 0.78],
        [2,  L.hubW * 0.38, L.hubH * 0.78],
        [3, -L.hubW * 0.38, L.hubH * 0.22],
        [4,  L.hubW * 0.38, L.hubH * 0.22]
    ]) {
        const rivF = makeMesh(`cuff_hub_rivet_${idx}`, rivetGeo, matMetal);
        rivF.rotation.x = Math.PI * 0.5;
        rivF.position.set(rx, ry, L.hubD * 0.5 + 0.005 * S);
        animGroup.add(rivF);
    }
    rivetGeo.dispose();

    // ---- 2. Night-Locator Photoluminescent Strips (<= 6% surface area) ----
    const glowTopGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.024 * S, 0.0025 * S, 1, 2.3);
    const glowTop = makeMesh('cuff_glow_strip_front', glowTopGeo, matGlow, false);
    glowTop.position.set(0, L.hubH + 0.008 * S, L.hubD * 0.16);
    animGroup.add(glowTop);
    glowTopGeo.dispose();

    const glowBackGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.3);
    const glowBack = makeMesh('cuff_glow_strip_back', glowBackGeo, matGlow, false);
    glowBack.position.set(0, L.hubH * 0.78, -L.hubD * 0.5 - 0.008 * S);
    animGroup.add(glowBack);
    glowBackGeo.dispose();

    // ---- 3. Twin Figure-8 Flex Cuff Loops, Serrated Pull Tails & Finger Rings ----
    const ribGeo = makeRoundedBox(0.005 * S, 0.004 * S, 0.022 * S, 0.0012 * S, 1, 2.2);
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.3));

    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const cx = sgn * (L.hubW * 0.34 + L.rLoop * 0.88);
        const cy = L.hubH * 0.56 + L.rLoop * 0.88;
        const rx = L.rLoop * 1.02;
        const ry = L.rLoop * 0.94;
        const loopPts = [
            [sgn * L.hubW * 0.22, L.hubH * 0.70, 0],
            [sgn * L.hubW * 0.28, L.hubH + 0.020 * S, 0]
        ];
        const steps = 14;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = Math.PI * (0.82 - t * 1.70);
            const lx = cx + sgn * Math.cos(ang) * rx;
            const ly = cy + Math.sin(ang) * ry;
            loopPts.push([lx, ly, 0]);
        }
        loopPts.push([sgn * L.hubW * 0.20, L.hubH * 0.30, 0]);

        const loopGeo = makeTaperedTube(loopPts, L.rStrap, 32, 8, {
            profile: 'strap', aspect: 2.95, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`cuff_loop_${tag}`, loopGeo, matStrap)));
        loopGeo.dispose();

        // Exit grip sleeve on lower side of hub
        const sleeve = makeMesh(`cuff_grip_sleeve_${tag}`, sleeveGeo, matRubber);
        sleeve.position.set(sgn * (L.hubW * 0.50 + 0.004 * S), L.hubH * 0.28, 0.004 * S);
        animGroup.add(sleeve);

        // Sweeping pull-tab tail strap
        const tailPts = [
            [sgn * L.hubW * 0.42, L.hubH * 0.28, 0.004 * S],
            [sgn * (L.hubW * 0.62 + 0.018 * S), 0.024 * S, 0.022 * S],
            [sgn * (L.hubW * 0.72 + 0.044 * S), 0.018 * S, 0.048 * S],
            [sgn * (L.hubW * 0.80 + 0.064 * S), 0.018 * S, 0.072 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [L.rTail, L.rTail, L.rTail * 0.92, L.rTail * 0.85], 14, 6, {
            profile: 'strap', aspect: 2.6, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`cuff_tail_${tag}`, tailGeo, matStrap)));
        tailGeo.dispose();

        // Chunky tactile ratchet serrations along each tail strap
        for (let r = 1; r <= 4; r++) {
            const u = r / 5;
            const px = sgn * (L.hubW * 0.56 + 0.012 * S + u * 0.056 * S);
            const py = 0.024 * S - u * 0.004 * S;
            const pz = 0.014 * S + u * 0.046 * S;
            const rib = makeMesh(`cuff_tail_rib_${tag}_${r}`, ribGeo, matStrap);
            rib.position.set(px, py + 0.003 * S, pz);
            rib.rotation.y = -sgn * 0.62;
            animGroup.add(rib);
        }

        // Finger-pull ring at tail tip
        const ringCx = sgn * (L.hubW * 0.80 + 0.080 * S);
        const ringCz = 0.086 * S;
        const ringPts = [];
        for (let a = 0; a < 12; a++) {
            const th = (a / 12) * Math.PI * 2;
            ringPts.push([ringCx + Math.cos(th) * L.rPullRing, 0.018 * S, ringCz + Math.sin(th) * L.rPullRing]);
        }
        const pullRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 18, 6, { closed: true, profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`cuff_pull_ring_${tag}`, pullRingGeo, matRubber)));
        pullRingGeo.dispose();
    }
    ribGeo.dispose();
    sleeveGeo.dispose();

    // ---- 4. Optional Spare Utility Zip-Tie Bundle + Tactical Carabiner Clip ----
    if (hasSpareBundle) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.042 * S, 0.005 * S, 1, 2.3));
        const bracket = makeMesh('bundle_mount_bracket', bracketGeo, matHub);
        bracket.position.set(0, 0.022 * S, -L.hubD * 0.5 - 0.014 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.042 * S, 0.007 * S, 2, 2.4));
        const keeper = markNamedPart(makeMesh('bundle_keeper_band', keeperGeo, matRubber));
        keeper.position.set(0, 0.022 * S, L.bundleZ);
        animGroup.add(keeper);
        keeperGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.013 * S, 0.015 * S, 0.0025 * S, 1, 2.3));
        const tieOffsets = [
            [1, -0.009 * S, 0.013 * S, -0.008 * S,  0.025],
            [2,  0.000 * S, 0.025 * S,  0.000 * S, -0.018],
            [3,  0.008 * S, 0.015 * S,  0.009 * S,  0.032]
        ];
        for (const [ti, dx, ty, dz, yawBase] of tieOffsets) {
            const yaw = yawBase + (rand() - 0.5) * 0.04;
            const halfLen = 0.165 * S;
            const tiePts = [
                [-halfLen + dx, ty, L.bundleZ + dz],
                [-halfLen * 0.35 + dx, ty + 0.002 * S, L.bundleZ + dz - 0.003 * S],
                [ halfLen * 0.35 + dx, ty + 0.002 * S, L.bundleZ + dz + 0.002 * S],
                [ halfLen + dx, ty + 0.006 * S, L.bundleZ + dz + 0.008 * S]
            ];
            const tieGeo = makeTaperedTube(tiePts, [L.rTie, L.rTie, L.rTie * 0.9, L.rTie * 0.55], 16, 6, {
                profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
            });
            const tieMesh = makeMesh(`spare_tie_strap_${ti}`, tieGeo, matSpare);
            tieMesh.rotation.y = yaw;
            animGroup.add(tieMesh);
            tieGeo.dispose();

            const head = makeMesh(`spare_tie_head_${ti}`, headGeo, matHub);
            head.position.set(-halfLen + dx - 0.006 * S, ty + 0.002 * S, L.bundleZ + dz);
            head.rotation.y = yaw;
            animGroup.add(head);
        }
        headGeo.dispose();

        // Tactical D-ring carabiner clipped onto the right side of the rear bracket
        const cbX = 0.046 * S;
        const cbY = 0.022 * S;
        const cbZ = L.bundleZ - 0.008 * S;
        const cbPts = [
            [cbX - 0.024 * S, cbY, cbZ + 0.006 * S],
            [cbX - 0.010 * S, cbY, cbZ - 0.024 * S],
            [cbX + 0.022 * S, cbY, cbZ - 0.026 * S],
            [cbX + 0.032 * S, cbY, cbZ - 0.004 * S],
            [cbX + 0.018 * S, cbY, cbZ + 0.016 * S],
            [cbX - 0.018 * S, cbY, cbZ + 0.012 * S]
        ];
        const cbGeo = makeTaperedTube(cbPts, L.rCarabiner, 18, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('bundle_carabiner_body', cbGeo, matMetal)));
        cbGeo.dispose();

        const gateGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.3);
        const gateMesh = makeMesh('bundle_carabiner_gate', gateGeo, matRubber);
        gateMesh.position.set(cbX + 0.004 * S, cbY, cbZ + 0.014 * S);
        gateMesh.rotation.y = 0.14;
        animGroup.add(gateMesh);
        gateGeo.dispose();
    }

    // ---- 5. Optional Serialized ID / Evidence Tag & Back Spec Decal ----
    if (hasIdTag) {
        const eyeletGeo = makeLatheProfile([
            [0.005 * S, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.005 * S, 0.008 * S]
        ], 10);
        const eyelet = makeMesh('cuff_hub_eyelet', eyeletGeo, matMetal);
        eyelet.position.set(0, L.hubH * 0.84, L.hubD * 0.5 + 0.007 * S);
        eyelet.rotation.x = Math.PI * 0.5;
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const th = (k / 10) * Math.PI * 2;
            ringPts.push([Math.cos(th) * 0.009 * S, L.hubH * 0.78 + Math.sin(th) * 0.009 * S, L.hubD * 0.5 + 0.016 * S]);
        }
        const tagRingGeo = makeTaperedTube(ringPts, 0.0022 * S, 14, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh('cuff_tag_ring', tagRingGeo, matMetal));
        tagRingGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0025 * S, 1, 2.4));
        const tagMesh = markNamedPart(makeMesh('cuff_id_tag_plate', tagGeo, matTag));
        tagMesh.position.set(0, L.hubH * 0.44, L.hubD * 0.5 + 0.022 * S);
        tagMesh.rotation.x = -0.16;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const idDecalMat = makeCanvasDecal('decal_cuff_id', (ctx, w, h) => {
            ctx.fillStyle = '#F7F1E3';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#262B33';
            ctx.fillRect(10, 10, w - 20, 46);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 26px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('FLEX-CUFF 8840', w * 0.5, 42, w - 32);
            ctx.fillStyle = '#C93B4B';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('LOAD 180 KG · NYLON 66', w * 0.5, 92, w - 28);
            ctx.fillStyle = '#1E2228';
            for (let b = 0; b < 18; b++) {
                const bw = (b % 3 === 0) ? 8 : 4;
                ctx.fillRect(26 + b * 11.5, 118, bw, 52);
            }
            ctx.strokeStyle = '#3A414A';
            ctx.lineWidth = 4;
            ctx.strokeRect(6, 6, w - 12, h - 12);
        }, { width: 256, height: 192, roughness: 0.62, metalness: 0.0, transparent: false });
        mountSurfaceDecal('decal_cuff_id_mesh', tagMesh, idDecalMat, [L.tagW * 0.88, L.tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const backSpecMat = makeCanvasDecal('decal_hub_spec', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DUAL-LOCK RATCHET', w * 0.5, 62, w - 34);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOT #OP3D-FC01', w * 0.5, 112, w - 34);
    }, { width: 256, height: 160, roughness: 0.65, metalness: 0.05, transparent: false });
    mountSurfaceDecal('decal_hub_spec_mesh', bezelBack, backSpecMat, [L.hubW * 0.62, L.hubH * 0.48], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 6. Standard Pickup Socket & Analytical Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.hubH * 0.5 + L.rLoop * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flex_cuffs_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}