// Asset: wooden_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi wooden shortbow with sculpted riser, laminated recurve limbs,
// horn tip nocks, wrapped leather grip, taut bowstring, optional ranger charm & warbow fittings.

export const meta = {
    id: 'wooden_shortbow',
    name: 'Wooden Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_draw', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'ranger', 'archer', 'wood', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'yew_warm', options: ['yew_warm', 'ash_light', 'ebony_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.24, step: 0.08 },
        bowStyle: { type: 'select', group: 'structure', default: 'recurve', options: ['hunting', 'recurve', 'ranger_war'] },
        hasRangerCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Recurve Shortbow', values: { woodFinish: 'yew_warm', accentColor: '', bowHeight: 1.04, bowStyle: 'recurve', hasRangerCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Hunting Bow', values: { woodFinish: 'ash_light', accentColor: '', bowHeight: 0.84, bowStyle: 'hunting', hasRangerCharm: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ranger Warbow', values: { woodFinish: 'yew_warm', accentColor: '#FF9E2C', bowHeight: 1.24, bowStyle: 'ranger_war', hasRangerCharm: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonwood Nightbow', values: { woodFinish: 'ebony_ranger', accentColor: '#00E5FF', bowHeight: 1.08, bowStyle: 'recurve', hasRangerCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Ash Warbow', values: { woodFinish: 'ash_light', accentColor: '#3B8C5A', bowHeight: 0.96, bowStyle: 'ranger_war', hasRangerCharm: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['feathered_arrow_bundle', 'leather_ranger_quiver', 'wooden_target_dummy', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, makeFeatherGeo, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['yew_warm', 'ash_light', 'ebony_ranger'], 'yew_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.84, 1.24, 1.04);
    const bowStyle = pick(options.bowStyle, ['hunting', 'recurve', 'ranger_war'], 'recurve');
    const hasRangerCharm = options.hasRangerCharm !== undefined ? Boolean(options.hasRangerCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bowHeight, bowStyle, hasRangerCharm, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: bowStyle === 'ranger_war' ? 'epic' : bowStyle === 'recurve' ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        yew_warm: { wood: '#9C6B3F', laminate: '#6E4726', leather: '#5A3A22', horn: '#E6D6BC', brass: '#D4A24C', charm: '#3B8C5A', glow: '#FF9E2C' },
        ash_light: { wood: '#C49A6C', laminate: '#7D5734', leather: '#6B4426', horn: '#EFE3CE', brass: '#C69546', charm: '#C93B4B', glow: '#3B8C5A' },
        ebony_ranger: { wood: '#4D3B32', laminate: '#2E2320', leather: '#33262A', horn: '#D6CCBE', brass: '#7E8898', charm: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.yew_warm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isRecurve = bowStyle !== 'hunting';
    const isWarbow = bowStyle === 'ranger_war';
    const halfH = bowHeight * 0.5 * S;
    const braceZ = (bowStyle === 'hunting' ? 0.205 : isWarbow ? 0.255 : 0.235) * S;

    const L = strictLayout({
        S,
        bowH: bowHeight * S,
        halfH,
        riserHalfH: 0.168 * S,
        riserThickX: (isWarbow ? 0.050 : 0.044) * S,
        riserDepthZ: 0.054 * S,
        rGrip: 0.024 * S,
        braceZ,
        stringZ: -braceZ - 0.005 * S,
        rString: 0.0044 * S,
        rServing: 0.0068 * S,
        arrowShelfY: 0.072 * S,
        limbBaseR: (isWarbow ? 0.028 : 0.025) * S,
        limbMidR: (isWarbow ? 0.023 : 0.020) * S,
        limbTipR: 0.013 * S,
        rRivet: 0.0065 * S
    });

    const matWood = makeMat('mat_bow_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matLaminate = makeMat('mat_bow_laminate', 'wood_natural', { color: pal.laminate, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matHorn = makeMat('mat_bow_horn', 'secondary_trim', { color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: '#E8DEC8', roughness: 0.88, metalness: 0.01, microKind: 'cloth' });
    const matServing = makeMat('mat_bow_serving', 'cloth_accent', { color: '#382920', roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matCharm = makeMat('mat_bow_charm', 'cloth_accent', { color: pal.charm, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.yew_warm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_laminate) matByName.mat_bow_laminate.color.set(p.laminate);
        if (matByName.mat_bow_leather) matByName.mat_bow_leather.color.set(p.leather);
        if (matByName.mat_bow_horn) matByName.mat_bow_horn.color.set(p.horn);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_charm) matByName.mat_bow_charm.color.set(p.charm);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.18);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Sculpted Riser (grip-center strictly at [0, 0, 0], +Z forward, +Y up)
    const rH = L.riserHalfH;
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -rH],
        [0.024 * S, -rH],
        [0.032 * S, -rH * 0.56],
        [0.025 * S, -0.055 * S],
        [0.023 * S, 0.0],
        [0.026 * S, 0.058 * S],
        [0.034 * S, rH * 0.62],
        [0.024 * S, rH],
        [-0.020 * S, rH],
        [-0.026 * S, rH * 0.55],
        [-0.020 * S, 0.055 * S],
        [-0.022 * S, 0.0],
        [-0.025 * S, -0.062 * S],
        [-0.026 * S, -rH * 0.58]
    ], L.riserThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const riserMesh = markNamedPart(makeMesh('bow_riser', riserGeo, matLaminate));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 0.56, rH * 1.62, 0.016 * S, 0.005 * S, 2, 2.4));
    const riserSpine = makeMesh('bow_riser_spine', spineGeo, matWood);
    riserSpine.position.set(0, 0, 0.024 * S);
    animGroup.add(riserSpine);
    spineGeo.dispose();

    // 2. Ergonomic Wrapped Leather Grip at [0, 0, 0]
    const gripWrapGeo = wrapRibbonOnSurface(() => L.rGrip + 0.004 * S, -0.072 * S, 0.060 * S, {
        turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rGrip * 1.18, -0.010 * S], [L.rGrip * 1.28, 0], [L.rGrip * 1.18, 0.010 * S], [0, 0.010 * S]
    ], 14, [1.0, 1.0, 1.12]);
    for (const [tag, yPos] of [['top', 0.062 * S], ['bot', -0.074 * S]]) {
        const bolster = makeMesh(`bow_grip_bolster_${tag}`, bolsterGeo, matLeather);
        bolster.position.set(0, yPos, 0.002 * S);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    // 3. Arrow Rest Shelf (+X side), Strike Pad & Sight Pin (zero obstruction along +Z arrow corridor)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.004 * S, 2, 2.3));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matHorn));
    arrowShelf.position.set(L.riserThickX * 0.5 + 0.012 * S, L.arrowShelfY - 0.008 * S, 0.004 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const padGeo = makeRoundedBox(0.008 * S, 0.032 * S, 0.034 * S, 0.002 * S, 2, 2.2);
    const strikePad = makeMesh('bow_strike_pad', padGeo, matLeather);
    strikePad.position.set(L.riserThickX * 0.5 + 0.003 * S, L.arrowShelfY + 0.012 * S, 0.004 * S);
    animGroup.add(strikePad);
    padGeo.dispose();

    const pinGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.022 * S], [0.0085 * S, 0.027 * S], [0, 0.031 * S]], 10);
    const sightPin = makeMesh('bow_sight_pin', pinGeo, matBrass);
    sightPin.rotation.z = -Math.PI * 0.5;
    sightPin.position.set(L.riserThickX * 0.5 - 0.004 * S, L.arrowShelfY + 0.022 * S, 0.020 * S);
    animGroup.add(sightPin);
    pinGeo.dispose();

    // 4. Riser Limb Ferrules & Domed Rivets
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.036 * S, L.riserDepthZ * 1.10, 0.008 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
        const yFer = sy * (rH - 0.014 * S);
        const fer = markNamedPart(makeMesh(`bow_ferrule_${tag}`, ferruleGeo, matBrass));
        fer.position.set(0, yFer, 0.003 * S);
        animGroup.add(fer);
        for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
            const riv = makeMesh(`bow_ferrule_rivet_${tag}_${sxTag}`, rivetGeo, matHorn);
            riv.position.set(sx * (L.riserThickX * 0.59), yFer, 0.004 * S);
            animGroup.add(riv);
        }
    }
    ferruleGeo.dispose();

    // 5. Sculpted Swept Bow Limbs (Upper +Y & Lower -Y) + Belly Laminates + Bindings + Horn Tip Nocks
    const span = L.halfH - rH;
    const buildLimbPoints = (sy, zOffset) => [
        [0, sy * (rH - 0.034 * S), 0.002 * S + zOffset],
        [0, sy * (rH + 0.022 * S), 0.010 * S + zOffset],
        [0, sy * (rH + span * 0.25), -0.016 * S + zOffset],
        [0, sy * (rH + span * 0.50), -L.braceZ * 0.38 + zOffset],
        [0, sy * (rH + span * 0.74), -L.braceZ * 0.80 + zOffset],
        [0, sy * (rH + span * 0.91), (isRecurve ? -L.braceZ * 1.09 : -L.braceZ * 0.95) + zOffset],
        [0, sy * L.halfH, -L.braceZ + zOffset]
    ];

    const nockGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.015 * S, -0.014 * S], [0.017 * S, 0.002 * S],
        [0.011 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0.007 * S, 0.032 * S], [0, 0.036 * S]
    ], 12, [0.95, 1.0, 1.15]));

    const tipCollarGeo = makeLatheProfile([
        [0, -0.010 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]
    ], 12, [1.05, 1.0, 0.82]);

    const bindingGeo = makeRoundedBox(L.limbMidR * 2.18, 0.022 * S, L.limbMidR * 1.48, 0.006 * S, 2, 2.3);

    for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
        const pts = buildLimbPoints(sy, 0);
        const limbRadii = [
            L.limbBaseR * 0.96, L.limbBaseR, L.limbBaseR * 0.90,
            L.limbMidR, L.limbMidR * 0.84, L.limbTipR * 1.15, L.limbTipR
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, limbRadii, 24, 12, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        }), 0.10);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matWood));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        const lamPts = buildLimbPoints(sy, -0.008 * S).slice(0, 6);
        const lamRadii = limbRadii.slice(0, 6).map((r) => r * 0.72);
        const lamGeo = makeTaperedTube(lamPts, lamRadii, 18, 10, {
            profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, -1], capEnds: true
        });
        animGroup.add(makeMesh(`bow_laminate_${tag}`, lamGeo, matLaminate));
        lamGeo.dispose();

        // Mid-limb rawhide bindings for chunky visual rhythm
        for (const [bIdx, ptIdx] of [[1, 2], [2, 4]]) {
            const pA = pts[ptIdx - 1];
            const pB = pts[ptIdx];
            const pC = pts[ptIdx + 1];
            const dy = pC[1] - pA[1];
            const dz = pC[2] - pA[2];
            const tiltX = Math.atan2(dz, dy);
            const band = makeMesh(`bow_binding_${tag}_${bIdx}`, bindingGeo, bIdx === 1 ? matLeather : matBrass);
            band.position.set(0, pB[1], pB[2]);
            band.rotation.x = tiltX;
            band.scale.setScalar(bIdx === 1 ? 1.05 : 0.84);
            animGroup.add(band);
        }

        // Tip nock & collar aligned to final limb tangent
        const pPrev = pts[5];
        const pTip = pts[6];
        const tipTiltX = Math.atan2(pTip[2] - pPrev[2], pTip[1] - pPrev[1]);

        const nock = markNamedPart(makeMesh(`bow_tip_nock_${tag}`, nockGeo, matHorn));
        nock.position.set(0, pTip[1], pTip[2]);
        nock.rotation.x = tipTiltX;
        animGroup.add(nock);

        const tipCollar = makeMesh(`bow_tip_collar_${tag}`, tipCollarGeo, matBrass);
        tipCollar.position.set(0, pPrev[1] + (pTip[1] - pPrev[1]) * 0.45, pPrev[2] + (pTip[2] - pPrev[2]) * 0.45);
        tipCollar.rotation.x = tipTiltX;
        animGroup.add(tipCollar);

        // Recurve & Warbow horn tip overlays
        if (isRecurve) {
            const overlayGeo = makeTaperedTube([pts[4], pts[5], pts[6]], [0.011 * S, 0.010 * S, 0.008 * S], 10, 8, {
                profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1], capEnds: true
            });
            const overlay = makeMesh(`bow_horn_overlay_${tag}`, overlayGeo, matHorn);
            overlay.position.set(0, 0, 0.007 * S);
            animGroup.add(overlay);
            overlayGeo.dispose();
        }

        // Warbow mid-limb brass reinforcement splints
        if (isWarbow) {
            const splintGeo = makeTaperedTube([pts[1], pts[2], pts[3]], [0.015 * S, 0.013 * S, 0.009 * S], 10, 8, {
                profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true
            });
            const splint = makeMesh(`bow_limb_splint_${tag}`, splintGeo, matBrass);
            splint.position.set(0, 0, 0.011 * S);
            animGroup.add(splint);
            splintGeo.dispose();
        }
    }
    nockGeo.dispose();
    tipCollarGeo.dispose();
    bindingGeo.dispose();

    // 6. Taut Bowstring, Center Serving, Nocking Beads & Optional String Silencers
    const stringEndY = L.halfH + 0.006 * S;
    const stringGeo = makeTaperedTube([
        [0, -stringEndY, L.stringZ],
        [0, 0, L.stringZ],
        [0, stringEndY, L.stringZ]
    ], [L.rString, L.rString, L.rString], 12, 8, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bow_string', stringGeo, matString)));
    stringGeo.dispose();

    const servingGeo = makeTaperedTube([
        [0, L.arrowShelfY - 0.085 * S, L.stringZ],
        [0, L.arrowShelfY + 0.065 * S, L.stringZ]
    ], [L.rServing, L.rServing], 8, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('bow_string_serving', servingGeo, matServing));
    servingGeo.dispose();

    const nockBeadGeo = new THREE.SphereGeometry(0.0082 * S, 8, 6);
    for (const [tag, dy] of [['top', 0.014 * S], ['bot', -0.014 * S]]) {
        const bead = makeMesh(`bow_nock_bead_${tag}`, nockBeadGeo, matBrass);
        bead.position.set(0, L.arrowShelfY + dy, L.stringZ);
        animGroup.add(bead);
    }
    nockBeadGeo.dispose();

    if (isRecurve) {
        const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.4, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 17 });
        for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
            const puff = makeMesh(`bow_silencer_${tag}`, puffGeo, matCharm);
            puff.position.set(0, sy * (L.halfH * 0.64), L.stringZ);
            animGroup.add(puff);
        }
        puffGeo.dispose();
    }

    // 7. Warbow Brass Cheek Guards & Forward Sight Guard
    if (isWarbow) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.145 * S, 0.040 * S, 0.004 * S, 2, 2.4));
        for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
            const guard = makeMesh(`bow_cheek_guard_${sxTag}`, cheekGeo, matBrass);
            guard.position.set(sx * (L.riserThickX * 0.5 + 0.003 * S), -0.095 * S, 0.004 * S);
            animGroup.add(guard);
        }
        cheekGeo.dispose();

        const sightGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.024 * S, 0.004 * S, 2, 2.4));
        const sightGuard = makeMesh('bow_sight_guard', sightGuardGeo, matBrass);
        sightGuard.position.set(L.riserThickX * 0.5 + 0.022 * S, L.arrowShelfY + 0.024 * S, 0.022 * S);
        animGroup.add(sightGuard);
        sightGuardGeo.dispose();
    }

    // 8. Riser Crest Plaques & 256px Woodland Ranger Emblem Decals
    const plaqueGeo = makeRoundedBox(0.008 * S, 0.056 * S, 0.036 * S, 0.002 * S, 2, 2.2);
    const plaqueL = makeMesh('bow_riser_plaque_l', plaqueGeo, matWood);
    plaqueL.position.set(L.riserThickX * 0.5 + (isWarbow ? 0.009 * S : 0.002 * S), -0.105 * S, 0.004 * S);
    animGroup.add(plaqueL);
    const plaqueR = makeMesh('bow_riser_plaque_r', plaqueGeo, matWood);
    plaqueR.position.set(-(L.riserThickX * 0.5 + (isWarbow ? 0.009 * S : 0.002 * S)), -0.105 * S, 0.004 * S);
    animGroup.add(plaqueR);
    plaqueGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_bow_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.laminate;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.quadraticCurveTo(w * 0.78, h * 0.48, w * 0.5, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.5, h * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.horn;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24 });

    mountSurfaceDecal('bow_emblem_l', plaqueL, emblemMat, [0.028 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_emblem_r', plaqueR, emblemMat, [0.028 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 9. Focal Woodland Talisman Core (core_pivot, positioned above arrow shelf on upper riser front)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    const gemBezel = makeMesh('bow_gem_bezel', bezelGeo, matBrass);
    gemBezel.position.set(0, 0.128 * S, 0.028 * S);
    animGroup.add(gemBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.128 * S, 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const coreGem = makeMesh('bow_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 10. Optional Skinned Ranger Feather & Ribbon Charm (<= 0.13m, anchored under lower riser)
    if (hasRangerCharm) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const charmRing = makeMesh('bow_charm_ring', ringGeo, matBrass);
        charmRing.position.set(0, -0.145 * S, 0.028 * S);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.155 * S, 0.028 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        tasselPivot.add(makeMesh('bow_charm_bead', beadGeo, matHorn));
        beadGeo.dispose();

        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, 0.008 * S],
            [0.010 * S, -0.115 * S, 0.012 * S]
        ], [0.010 * S, 0.014 * S, 0.005 * S], matCharm, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const featherGeo = makeFeatherGeo(0.068 * S, 0.022 * S, 0.004 * S, { segL: 5, ringPts: 6, droop: 0.006 * S, style: 'avian_organic' });
        const charmFeather = makeMesh('bow_charm_feather', featherGeo, matHorn);
        charmFeather.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1], tassel.tipLocalPos[2]);
        charmFeather.rotation.set(Math.PI * 0.5, 0, 0.18);
        tassel.tipBone.add(charmFeather);
        featherGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowShelfY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowShelfY, 0.068 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}