// Asset: violin_and_bow | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'violin_and_bow',
    name: 'Artisan Violin and Bow',
    pack: 'music_stage',
    archetype: 'handheld_weapon', // Routed to handheld for precise hand placement and mounting
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'instrument', 'musical'],
    sceneTags: ['instrument', 'violin', 'bow', 'music', 'orchestra', 'classic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'mahogany', options: ['maple', 'mahogany', 'ebony_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        violinLength: { type: 'number', group: 'proportion', default: 0.60, min: 0.48, max: 0.72, step: 0.04 },
        neckStretch: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasChinRest: { type: 'boolean', group: 'structure', default: true },
        hasFineTuners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Mahogany Classic', values: { woodStyle: 'mahogany', accentColor: '', violinLength: 0.60, neckStretch: 0.24, hasChinRest: true, hasFineTuners: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Student Fiddle', values: { woodStyle: 'maple', accentColor: '', violinLength: 0.48, neckStretch: 0.18, hasChinRest: false, hasFineTuners: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Symphony Concertmaster', values: { woodStyle: 'mahogany', accentColor: '', violinLength: 0.72, neckStretch: 0.30, hasChinRest: true, hasFineTuners: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Midnight Sonata', values: { woodStyle: 'ebony_midnight', accentColor: '#00E5FF', violinLength: 0.64, neckStretch: 0.24, hasChinRest: true, hasFineTuners: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Varnish Royal Amber', values: { woodStyle: 'maple', accentColor: '#FF9E2C', violinLength: 0.56, neckStretch: 0.28, hasChinRest: true, hasFineTuners: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grand_concert_piano', 'symphonic_harp', 'orchestra_music_stand', 'stylized_flute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['maple', 'mahogany', 'ebony_midnight'], 'mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const violinLength = clamp(options.violinLength, 0.48, 0.72, 0.60);
    const neckStretch = clamp(options.neckStretch, 0.18, 0.30, 0.24);
    const hasChinRest = options.hasChinRest !== undefined ? Boolean(options.hasChinRest) : true;
    const hasFineTuners = options.hasFineTuners !== undefined ? Boolean(options.hasFineTuners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodStyle, accentColor, violinLength, neckStretch, hasChinRest, hasFineTuners, nightMode, scale: S });

    const WOOD_PALETTES = {
        maple: { body: '#D4A26C', back: '#B8824C', fingerboard: '#2C2A29', trim: '#5A3A22', pegs: '#3C2415', glow: '#FF9E2C' },
        mahogany: { body: '#9C4C30', back: '#7C3620', fingerboard: '#1E1C1B', trim: '#331B10', pegs: '#1A0C06', glow: '#FF3B6B' },
        ebony_midnight: { body: '#2E2D32', back: '#1F1E22', fingerboard: '#121113', trim: '#3C3A42', pegs: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = WOOD_PALETTES[woodStyle] || WOOD_PALETTES.mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyL: violinLength * S,
        bodyW: 0.22 * S,
        bodyThick: 0.052 * S,
        neckL: neckStretch * S,
        neckR: 0.012 * S,
        bowL: 0.68 * S,
        bowH: 0.014 * S
    });

    // Material definitions conforming to the 5-Tier PBR Roughness Ladder
    const matBody = makeMat('mat_viol_body', 'wood_natural', { color: pal.body, roughness: 0.32, metalness: 0.04, microKind: 'wood' });
    const matBack = makeMat('mat_viol_back', 'wood_natural', { color: pal.back, roughness: 0.40, metalness: 0.04, microKind: 'wood' });
    const matFingerboard = makeMat('mat_viol_fbd', 'wood_natural', { color: pal.fingerboard, roughness: 0.72, metalness: 0.02, microKind: 'cork' });
    const matPegs = makeMat('mat_viol_pegs', 'wood_natural', { color: pal.pegs, roughness: 0.60, metalness: 0.05 });
    const matBridge = makeMat('mat_viol_bridge', 'secondary_trim', { color: '#E2C285', roughness: 0.78, metalness: 0.02 });
    const matStrings = makeMat('mat_viol_strings', 'metal_hardware', { color: '#EEF5FB', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBowHair = makeMat('mat_viol_bowhair', 'cloth_accent', { color: '#FFF6E5', roughness: 0.85, metalness: 0.01 });
    const matGlow = makeMat('mat_viol_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = WOOD_PALETTES[applied.woodStyle] || WOOD_PALETTES.mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viol_body) matByName.mat_viol_body.color.set(p.body);
        if (matByName.mat_viol_back) matByName.mat_viol_back.color.set(p.back);
        if (matByName.mat_viol_fbd) matByName.mat_viol_fbd.color.set(p.fingerboard);
        if (matByName.mat_viol_pegs) matByName.mat_viol_pegs.color.set(p.pegs);
        if (matByName.mat_viol_glow) {
            matByName.mat_viol_glow.color.set(g);
            setDayEmissive(matByName.mat_viol_glow, g, 0.2);
            setNightEmissive(matByName.mat_viol_glow, g, 1.5);
        }
    });

    // 1. VIOLIN BODY (Chunky Amiibo rounded G2 outline shape)
    const bodyW_half = L.bodyW * 0.5;
    const waistW_half = L.bodyW * 0.32;
    const bodyPoints = [
        [0, -L.bodyL * 0.5],
        [bodyW_half * 0.72, -L.bodyL * 0.44],
        [bodyW_half * 0.96, -L.bodyL * 0.26],
        [bodyW_half * 0.85, -L.bodyL * 0.14],
        [waistW_half, -L.bodyL * 0.02],
        [waistW_half, L.bodyL * 0.08],
        [bodyW_half * 0.82, L.bodyL * 0.18],
        [bodyW_half * 0.92, L.bodyL * 0.32],
        [bodyW_half * 0.56, L.bodyL * 0.48],
        [0, L.bodyL * 0.5],
        [-bodyW_half * 0.56, L.bodyL * 0.48],
        [-bodyW_half * 0.92, L.bodyL * 0.32],
        [-bodyW_half * 0.82, L.bodyL * 0.18],
        [-waistW_half, L.bodyL * 0.08],
        [-waistW_half, -L.bodyL * 0.02],
        [-bodyW_half * 0.85, -L.bodyL * 0.14],
        [-bodyW_half * 0.96, -L.bodyL * 0.26],
        [-bodyW_half * 0.72, -L.bodyL * 0.44]
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bodyPoints, L.bodyThick, 0.010 * S,
        { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    const mainViolinBody = markNamedPart(makeMesh('violin_body_front', bodyGeo, matBody));
    animGroup.add(mainViolinBody);
    bodyGeo.dispose();

    // 2. F-HOLES DECAL (Elegantly mounted on both soundboard shoulders)
    const fHoleCrestMat = makeCanvasDecal('mat_viol_fholes', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.fingerboard;
        // Draw Left F-Hole
        ctx2d.beginPath();
        ctx2d.arc(w * 0.3, h * 0.22, 12, 0, Math.PI * 2);
        ctx2d.arc(w * 0.38, h * 0.76, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.fingerboard;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.3, h * 0.25);
        ctx2d.bezierCurveTo(w * 0.15, h * 0.4, w * 0.5, h * 0.6, w * 0.38, h * 0.72);
        ctx2d.stroke();

        // Draw Right F-Hole
        ctx2d.fillStyle = pal.fingerboard;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.7, h * 0.22, 12, 0, Math.PI * 2);
        ctx2d.arc(w * 0.62, h * 0.76, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.7, h * 0.25);
        ctx2d.bezierCurveTo(w * 0.85, h * 0.4, w * 0.5, h * 0.6, w * 0.62, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, transparent: true });

    mountSurfaceDecal('violin_body_f_holes', mainViolinBody, fHoleCrestMat, [L.bodyW * 0.78, L.bodyL * 0.42], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. VIOLIN NECK & SCROLL
    const neckY = L.bodyL * 0.5 + L.neckL * 0.5;
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.neckL, 0.026 * S, 0.006 * S, 2, 2.15));
    const violinNeck = markNamedPart(makeMesh('violin_neck', neckGeo, matBack));
    violinNeck.position.set(0, neckY, 0.008 * S);
    animGroup.add(violinNeck);
    neckGeo.dispose();

    // The scroll at the end of the neck
    const scrollPegboxY = L.bodyL * 0.5 + L.neckL + 0.035 * S;
    const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.08 * S, 0.036 * S, 0.008 * S, 2, 2.25));
    const violinScroll = markNamedPart(makeMesh('violin_scroll_head', scrollGeo, matBack));
    violinScroll.position.set(0, scrollPegboxY, 0.016 * S);
    animGroup.add(violinScroll);
    scrollGeo.dispose();

    // 4. PEGS (4 pegs placed in the scroll/pegbox)
    const pegBaseGeo = new THREE.CylinderGeometry(0.004 * S, 0.003 * S, 0.034 * S, 6);
    const pegHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.006 * S, 0.014 * S, 0.002 * S, 2, 2.0));
    for (let i = 0; i < 4; i++) {
        const pegSide = (i % 2 === 0) ? 1 : -1;
        const pegZ = 0.014 * S + (i * 0.012 * S);
        const pegPivotY = scrollPegboxY - 0.025 * S + (i * 0.015 * S);

        const pegGrp = makeOffsetGroup(animGroup, `violin_peg_${i}`, { rot: [0, 0, pegSide * 0.2] });
        pegGrp.position.set(pegSide * 0.018 * S, pegPivotY, pegZ);

        const pegShaft = makeMesh(`peg_shaft_${i}`, pegBaseGeo, matPegs);
        pegShaft.rotation.z = Math.PI * 0.5;
        pegGrp.add(pegShaft);

        const pegHead = makeMesh(`peg_head_${i}`, pegHeadGeo, matPegs);
        pegHead.position.set(pegSide * 0.018 * S, 0, 0);
        pegGrp.add(pegHead);
    }
    pegBaseGeo.dispose();
    pegHeadGeo.dispose();

    // 5. FINGERBOARD
    const fbdL = L.bodyL * 0.42 + L.neckL * 0.9;
    const fbdY = L.bodyL * 0.05 + fbdL * 0.5;
    const fbdGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, fbdL, 0.008 * S, 0.002 * S, 2, 2.0));
    const fingerboard = markNamedPart(makeMesh('violin_fingerboard', fbdGeo, matFingerboard));
    fingerboard.position.set(0, fbdY, 0.022 * S);
    animGroup.add(fingerboard);
    fbdGeo.dispose();

    // 6. BRIDGE (Fitted onto the violin soundboard)
    const bridgeY = -L.bodyL * 0.04 * S;
    const bridgeW = L.bodyW * 0.36;
    const bridgePoints = [
        [-bridgeW * 0.5, 0],
        [-bridgeW * 0.42, 0.038 * S],
        [0, 0.045 * S],
        [bridgeW * 0.42, 0.038 * S],
        [bridgeW * 0.5, 0],
        [bridgeW * 0.22, 0.014 * S],
        [0, 0.022 * S],
        [-bridgeW * 0.22, 0.014 * S]
    ];
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bridgePoints, 0.010 * S, 0.002 * S,
        { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
    ));
    const bridge = markNamedPart(makeMesh('violin_bridge', bridgeGeo, matBridge));
    bridge.position.set(0, bridgeY, L.bodyThick * 0.5);
    bridge.rotation.x = Math.PI * 0.5;
    animGroup.add(bridge);
    bridgeGeo.dispose();

    // 7. TAILPIECE
    const tailpieceW = L.bodyW * 0.22;
    const tailpieceL = L.bodyL * 0.32;
    const tailpiecePoints = [
        [-tailpieceW * 0.3, -tailpieceL * 0.5],
        [tailpieceW * 0.3, -tailpieceL * 0.5],
        [tailpieceW * 0.5, tailpieceL * 0.5],
        [-tailpieceW * 0.5, tailpieceL * 0.5]
    ];
    const tailpieceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        tailpiecePoints, 0.012 * S, 0.003 * S,
        { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ));
    const tailpiece = markNamedPart(makeMesh('violin_tailpiece', tailpieceGeo, matFingerboard));
    tailpiece.position.set(0, -L.bodyL * 0.34, L.bodyThick * 0.5 + 0.008 * S);
    animGroup.add(tailpiece);
    tailpieceGeo.dispose();

    // 8. STRINGS (4 strings from pegbox to bridge to tailpiece)
    const stringXOffsets = [-0.008 * S, -0.003 * S, 0.003 * S, 0.008 * S];
    const strPegboxY = scrollPegboxY - 0.015 * S;
    const strBridgeY = bridgeY;
    const strBridgeZ = L.bodyThick * 0.5 + 0.045 * S;
    const strTailY = -L.bodyL * 0.28;

    const stringLineGeo = new THREE.CylinderGeometry(0.0016 * S, 0.0016 * S, 1.0, 4);
    for (let i = 0; i < 4; i++) {
        const sx = stringXOffsets[i];

        // Segment 1: Pegbox to Bridge
        const dx1 = 0;
        const dy1 = strBridgeY - strPegboxY;
        const dz1 = strBridgeZ - 0.026 * S;
        const len1 = Math.sqrt(dx1 * dx1 + dy1 * dy1 + dz1 * dz1);

        const str1 = makeMesh(`violin_string_${i}_a`, stringLineGeo, matStrings);
        str1.scale.set(1, len1, 1);
        str1.position.set(sx * 0.65, strPegboxY + dy1 * 0.5, 0.026 * S + dz1 * 0.5);
        str1.rotation.x = Math.atan2(dz1, dy1) + Math.PI * 0.5;
        animGroup.add(str1);

        // Segment 2: Bridge to Tailpiece
        const dy2 = strTailY - strBridgeY;
        const dz2 = (L.bodyThick * 0.5 + 0.015 * S) - strBridgeZ;
        const len2 = Math.sqrt(dx1 * dx1 + dy2 * dy2 + dz2 * dz2);

        const str2 = makeMesh(`violin_string_${i}_b`, stringLineGeo, matStrings);
        str2.scale.set(1, len2, 1);
        str2.position.set(sx, strBridgeY + dy2 * 0.5, strBridgeZ + dz2 * 0.5);
        str2.rotation.x = Math.atan2(dz2, dy2) + Math.PI * 0.5;
        animGroup.add(str2);
    }
    stringLineGeo.dispose();

    // 9. CHIN REST (Optional, structured accessory on left body side)
    if (hasChinRest) {
        const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.38, L.bodyL * 0.18, 0.018 * S, 0.006 * S, 2, 2.25));
        const chinRest = markNamedPart(makeMesh('violin_chin_rest', chinGeo, matFingerboard));
        chinRest.position.set(-L.bodyW * 0.26, -L.bodyL * 0.40, L.bodyThick * 0.5 + 0.008 * S);
        chinRest.rotation.set(0.1, -0.15, 0.22);
        animGroup.add(chinRest);
        chinGeo.dispose();
    }

    // 10. GLOWING RUNIC SONATA CORE
    const sonarPivot = markNamedPart(mountPivotAtLocal('sonata_core_pivot', animGroup, [0, -L.bodyL * 0.16, L.bodyThick * 0.5 + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sonarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.016 * S, 0)));
    sonarPivot.add(makeMesh('violin_sonata_gem', sonarGeo, matGlow, false));
    sonarGeo.dispose();

    // 11. THE BOW (An separate elegant accessory side item offset on +X)
    const bowOffsetGroup = makeOffsetGroup(animGroup, 'bow_offset_assembly', { rot: [0, 0, 0.35], pos: [L.bodyW * 0.95, -0.06 * S, 0.02 * S] });

    // Bow Stick
    const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.bowL, 0.008 * S, 0.002 * S, 2, 2.0));
    const bowStick = markNamedPart(makeMesh('bow_wood_stick', stickGeo, matBack));
    bowOffsetGroup.add(bowStick);
    stickGeo.dispose();

    // Bow Frog (At bottom)
    const frogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.038 * S, 0.014 * S, 0.002 * S, 2, 2.0));
    const bowFrog = markNamedPart(makeMesh('bow_frog_assembly', frogGeo, matFingerboard));
    bowFrog.position.set(0, -L.bowL * 0.46, -0.006 * S);
    bowOffsetGroup.add(bowFrog);
    frogGeo.dispose();

    // Bow Hair (Taut white ribbon parallel to the stick)
    const hairGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.004 * S, L.bowL * 0.95, 0.002 * S, 0.001 * S, 2, 2.0));
    const bowHair = markNamedPart(makeMesh('bow_hair_ribbon', hairGeo, matBowHair));
    bowHair.position.set(0, 0.012 * S, -0.015 * S);
    bowOffsetGroup.add(bowHair);
    hairGeo.dispose();

    // 12. SOCKETS AND COLLIDERS
    addSocket('grip', animGroup, [0, L.bodyL * 0.2, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('bow_hand', animGroup, [L.bodyW * 0.95, -L.bowL * 0.24, 0.015 * S], [0, 0, 0.35], { provides: 'weapon_melee' });
    addAutoCollider(animGroup, { name: 'col_violin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}