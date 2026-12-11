// Asset: camp_hatchet_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi camp hatchet with curved hickory haft, forged bearded head, honed steel bit & optional leather overstrike collar.

export const meta = {
    id: 'camp_hatchet_axe',
    name: 'Camp Hatchet Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'woodcutting_tool', 'campfire_utility'],
    sceneTags: ['weapon', 'axe', 'hatchet', 'camp', 'outdoor', 'survival', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_ranger', options: ['forged_ranger', 'brass_scout', 'alpine_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.62, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.21, min: 0.17, max: 0.27, step: 0.02 },
        hasLeatherCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Camp Hatchet', values: { finish: 'forged_ranger', accentColor: '', haftLength: 0.48, headWidth: 0.21, hasLeatherCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Kindling Hatchet', values: { finish: 'alpine_tactical', accentColor: '', haftLength: 0.38, headWidth: 0.17, hasLeatherCollar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Felling Forest Axe', values: { finish: 'brass_scout', accentColor: '', haftLength: 0.62, headWidth: 0.27, hasLeatherCollar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Trail Hatchet', values: { finish: 'alpine_tactical', accentColor: '#FF9E2C', haftLength: 0.50, headWidth: 0.21, hasLeatherCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bearded Carving Hatchet', values: { finish: 'brass_scout', accentColor: '#00E5FF', haftLength: 0.44, headWidth: 0.25, hasLeatherCollar: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['camp_fire_pit', 'scout_field_backpack', 'camping_oil_lantern', 'wooden_chopping_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLoftSurface, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_ranger', 'brass_scout', 'alpine_tactical'], 'forged_ranger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.38, 0.62, 0.48);
    const headWidth = clamp(options.headWidth, 0.17, 0.27, 0.21);
    const hasLeatherCollar = options.hasLeatherCollar !== undefined ? Boolean(options.hasLeatherCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, haftLength, headWidth, hasLeatherCollar, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        forged_ranger: { wood: '#9C6B3F', wedge: '#7A502C', leather: '#5A3A22', forged: '#3A414A', bit: '#C4D0DC', brass: '#D4A24C', cord: '#C93B4B', glow: '#FF9E2C' },
        brass_scout: { wood: '#8B5A32', wedge: '#6A4120', leather: '#4B2E1A', forged: '#434B56', bit: '#D4DEE8', brass: '#E0B25A', cord: '#3B8C5A', glow: '#FFAE38' },
        alpine_tactical: { wood: '#6E4726', wedge: '#52341C', leather: '#3A322E', forged: '#2E343D', bit: '#B8C4D0', brass: '#A8B2BE', cord: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_ranger;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pommelY = -0.135 * S;
    const headY = (haftLength - 0.185) * S;
    const L = strictLayout({
        S,
        haftLen: haftLength * S,
        pommelY,
        headY,
        eyeTopY: headY + 0.044 * S,
        rGripX: 0.019 * S,
        rGripZ: 0.026 * S,
        headW: headWidth * S,
        eyeThickX: 0.048 * S,
        cheekThickX: 0.036 * S,
        bitThickX: 0.022 * S,
        pollZ: -(headWidth * 0.30) * S,
        bitZ: (headWidth * 0.70) * S,
        rRivet: 0.0085 * S,
        rRing: 0.018 * S
    });

    const matWood = makeMat('mat_hatchet_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWedge = makeMat('mat_hatchet_wedge', 'wood_natural', { color: pal.wedge, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matLeather = makeMat('mat_hatchet_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matForged = makeMat('mat_hatchet_forged', 'metal_hardware', { color: pal.forged, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle' });
    const matBit = makeMat('mat_hatchet_bit', 'metal_hardware', { color: pal.bit, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_hatchet_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCord = makeMat('mat_hatchet_cord', 'cloth_accent', { color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_hatchet_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_ranger;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hatchet_wood) matByName.mat_hatchet_wood.color.set(p.wood);
        if (matByName.mat_hatchet_wedge) matByName.mat_hatchet_wedge.color.set(p.wedge);
        if (matByName.mat_hatchet_leather) matByName.mat_hatchet_leather.color.set(p.leather);
        if (matByName.mat_hatchet_forged) matByName.mat_hatchet_forged.color.set(p.forged);
        if (matByName.mat_hatchet_bit) matByName.mat_hatchet_bit.color.set(p.bit);
        if (matByName.mat_hatchet_brass) matByName.mat_hatchet_brass.color.set(p.brass);
        if (matByName.mat_hatchet_cord) matByName.mat_hatchet_cord.color.set(p.cord);
        if (matByName.mat_hatchet_ember) {
            matByName.mat_hatchet_ember.color.set(g);
            setDayEmissive(matByName.mat_hatchet_ember, g, 0.18);
            setNightEmissive(matByName.mat_hatchet_ember, g, 1.45);
        }
    });

    // 1. Ergonomic S-curved hickory haft (oval cross-section, fawn's-foot pommel swell, flared eye shoulder)
    const haftPath = [
        [0, L.pommelY, -0.014 * S],
        [0, -0.085 * S, -0.004 * S],
        [0, 0.0, 0.0],
        [0, L.headY * 0.45, 0.007 * S],
        [0, L.headY - 0.055 * S, 0.004 * S],
        [0, L.eyeTopY - 0.004 * S, 0.0]
    ];
    const haftStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rGripX * 1.24, scaleY: L.rGripZ * 1.38 },
        { t: 0.16, profile: 'circle', scaleX: L.rGripX * 1.04, scaleY: L.rGripZ * 1.06 },
        { t: 0.34, profile: 'circle', scaleX: L.rGripX, scaleY: L.rGripZ },
        { t: 0.68, profile: 'circle', scaleX: L.rGripX * 0.96, scaleY: L.rGripZ * 1.02 },
        { t: 0.86, profile: 'circle', scaleX: L.rGripX * 1.10, scaleY: L.rGripZ * 1.26 },
        { t: 1.0, profile: 'circle', scaleX: L.rGripX * 1.04, scaleY: L.rGripZ * 1.34 }
    ];
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('hatchet_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    // Fawn's-foot pommel cap & brass lanyard ferrule
    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGripX * 2.55, 0.028 * S, L.rGripZ * 2.85, 0.010 * S, 2, 2.4));
    const pommelCap = markNamedPart(makeMesh('hatchet_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, L.pommelY - 0.006 * S, -0.015 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.006 * S], [0.024 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], 14, [0.92, 1.0, 1.24]);
    const pommelFerrule = markNamedPart(makeMesh('hatchet_pommel_ferrule', ferruleGeo, matBrass));
    pommelFerrule.position.set(0, L.pommelY + 0.006 * S, -0.011 * S);
    animGroup.add(pommelFerrule);
    ferruleGeo.dispose();

    // Spiral leather grip wrap strictly centered around [0, 0, 0] + upper/lower brass collars
    const gripWrapGeo = wrapRibbonOnSurface(L.rGripZ * 1.02, -0.072 * S, 0.072 * S, {
        turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    gripWrapGeo.scale(L.rGripX / L.rGripZ, 1.0, 1.0);
    const gripWrap = markNamedPart(makeMesh('hatchet_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const gripRingGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.029 * S, 0.004 * S], [0.029 * S, 0.013 * S], [0.026 * S, 0.017 * S], [0, 0.017 * S]
    ], 14, [0.82, 1.0, 1.08]);
    const gripCollarTop = markNamedPart(makeMesh('hatchet_grip_collar_top', gripRingGeo, matBrass));
    gripCollarTop.position.set(0, 0.068 * S, 0.002 * S);
    animGroup.add(gripCollarTop);
    const gripCollarBot = markNamedPart(makeMesh('hatchet_grip_collar_bot', gripRingGeo, matBrass));
    gripCollarBot.position.set(0, -0.086 * S, -0.003 * S);
    animGroup.add(gripCollarBot);
    gripRingGeo.dispose();

    // 2. Forged iron axe eye, top hickory + steel cross-wedge (top_down hero detail), and hammer poll (-Z)
    const eyePts = [
        [-0.044 * S, -0.042 * S],
        [0.048 * S, -0.046 * S],
        [0.056 * S, 0.042 * S],
        [-0.044 * S, 0.040 * S]
    ];
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyePts, L.eyeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const eyeMesh = markNamedPart(makeMesh('hatchet_eye_housing', eyeGeo, matForged));
    eyeMesh.position.set(0, L.headY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const woodWedgeGeo = makeRoundedBox(L.rGripX * 1.95, 0.018 * S, L.rGripZ * 2.55, 0.005 * S, 2, 2.3);
    const woodWedge = markNamedPart(makeMesh('hatchet_wood_wedge', woodWedgeGeo, matWedge));
    woodWedge.position.set(0, L.eyeTopY + 0.003 * S, 0);
    animGroup.add(woodWedge);
    woodWedgeGeo.dispose();

    const steelWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.rGripZ * 1.95, 0.003 * S, 2, 2.4));
    const steelWedge = markNamedPart(makeMesh('hatchet_steel_cross_wedge', steelWedgeGeo, matBit));
    steelWedge.position.set(0, L.eyeTopY + 0.011 * S, 0);
    animGroup.add(steelWedge);
    steelWedgeGeo.dispose();

    // Hammer poll (-Z) + recessed waffle striking face
    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.90, 0.072 * S, Math.abs(L.pollZ) * 0.72, 0.010 * S, 2, 2.4));
    const pollMesh = markNamedPart(makeMesh('hatchet_poll_block', pollGeo, matForged));
    pollMesh.position.set(0, L.headY, L.pollZ * 0.66);
    animGroup.add(pollMesh);
    pollGeo.dispose();

    const pollFaceGeo = makeRecessedPanel(L.eyeThickX * 0.76, 0.056 * S, 0.018 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
    const pollFace = markNamedPart(makeMesh('hatchet_poll_face', pollFaceGeo, matBit));
    pollFace.position.set(0, L.headY, L.pollZ - 0.002 * S);
    animGroup.add(pollFace);
    pollFaceGeo.dispose();

    // 3. Chunky bearded forged cheek body (+Z) + bright faceted cutting bit + recessed fullers
    const bitReach = L.bitZ;
    const cheekPts = [
        [0.018 * S, -0.044 * S],
        [bitReach * 0.42, -0.054 * S],
        [bitReach * 0.74, -0.088 * S],
        [bitReach * 0.90, -0.072 * S],
        [bitReach * 0.94, 0.002 * S],
        [bitReach * 0.86, 0.068 * S],
        [bitReach * 0.56, 0.060 * S],
        [0.018 * S, 0.042 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('hatchet_cheek_body', cheekGeo, matForged));
    cheekMesh.position.set(0, L.headY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const bitPts = [
        [bitReach * 0.66, -0.084 * S],
        [bitReach * 0.88, -0.092 * S],
        [bitReach * 1.03, -0.048 * S],
        [bitReach * 1.06, 0.006 * S],
        [bitReach * 1.00, 0.062 * S],
        [bitReach * 0.84, 0.078 * S],
        [bitReach * 0.64, 0.058 * S],
        [bitReach * 0.76, 0.004 * S]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(bitPts, L.bitThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    })), 0.16);
    const bitMesh = markNamedPart(makeMesh('hatchet_cutting_bit', bitGeo, matBit));
    bitMesh.position.set(0, L.headY, 0);
    animGroup.add(bitMesh);
    bitGeo.dispose();

    // Recessed side fullers on +X and -X cheeks
    const fullerLenZ = bitReach * 0.36;
    const fullerLGeo = makeRecessedPanel(0.014 * S, 0.044 * S, fullerLenZ, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' });
    const fullerL = markNamedPart(makeMesh('hatchet_fuller_l', fullerLGeo, matForged));
    fullerL.position.set(L.cheekThickX * 0.50, L.headY, bitReach * 0.44);
    animGroup.add(fullerL);
    fullerLGeo.dispose();

    const fullerRGeo = makeRecessedPanel(0.014 * S, 0.044 * S, fullerLenZ, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' });
    const fullerR = markNamedPart(makeMesh('hatchet_fuller_r', fullerRGeo, matForged));
    fullerR.position.set(-L.cheekThickX * 0.50, L.headY, bitReach * 0.44);
    animGroup.add(fullerR);
    fullerRGeo.dispose();

    // Top spine lug & lower beard reinforcement lugs
    const topLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.72, 0.016 * S, 0.078 * S, 0.006 * S, 2, 2.4));
    const topLug = markNamedPart(makeMesh('hatchet_cheek_lug_top', topLugGeo, matBrass));
    topLug.position.set(0, L.headY + 0.045 * S, bitReach * 0.34);
    animGroup.add(topLug);
    topLugGeo.dispose();

    const botLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.86, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.4));
    const botLug = markNamedPart(makeMesh('hatchet_cheek_lug_bot', botLugGeo, matBrass));
    botLug.position.set(0, L.headY - 0.046 * S, 0.008 * S);
    animGroup.add(botLug);
    botLugGeo.dispose();

    // 4 chunky domed cheek rivets on eye housing
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [-0.022 * S, 0.026 * S].entries()) {
            const riv = makeMesh(`hatchet_eye_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.eyeThickX * 0.52), L.headY + (idx === 0 ? 0.012 : -0.010) * S, rz);
            animGroup.add(riv);
        }
    }

    // 256px Camp Ranger Pine-Crest Decal on +X cheek
    const crestMat = makeCanvasDecal('mat_hatchet_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.forged;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.56);
        ctx2d.lineTo(w * 0.62, h * 0.56);
        ctx2d.lineTo(w * 0.82, h * 0.78);
        ctx2d.lineTo(w * 0.18, h * 0.78);
        ctx2d.lineTo(w * 0.38, h * 0.56);
        ctx2d.lineTo(w * 0.22, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillRect(w * 0.45, h * 0.78, w * 0.10, h * 0.11);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.30 });
    mountSurfaceDecal('hatchet_crest_decal', eyeMesh, crestMat, [0.054 * S, 0.054 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Localized ember / tritium trail-marker core (core_pivot) + twin side night-sight dots
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4));
    const coreBezel = markNamedPart(makeMesh('hatchet_core_bezel', bezelGeo, matBrass));
    coreBezel.position.set(0, L.headY + 0.048 * S, L.pollZ * 0.56);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.056 * S, L.pollZ * 0.56], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('hatchet_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const dotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const dot = makeMesh(`hatchet_tritium_${sx > 0 ? 'l' : 'r'}`, dotGeo, matEmber, false);
        dot.position.set(sx * (L.eyeThickX * 0.46), L.headY + 0.022 * S, L.pollZ * 0.62);
        animGroup.add(dot);
    }
    dotGeo.dispose();

    // 5. Optional stitched leather overstrike collar + back lacing buckle + braided pommel lanyard
    if (hasLeatherCollar) {
        const collarY = L.headY - 0.088 * S;
        const collarGeo = makeRoundedBox(L.rGripX * 2.55, 0.072 * S, L.rGripZ * 2.85, 0.012 * S, 2, 2.4, 1.10);
        const collarMesh = markNamedPart(makeMesh('hatchet_overstrike_collar', collarGeo, matLeather));
        collarMesh.position.set(0, collarY, 0.004 * S);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const strapGeo = makeRoundedBox(L.rGripX * 2.74, 0.012 * S, L.rGripZ * 3.04, 0.005 * S, 2, 2.4);
        for (const [idx, dy] of [-0.020 * S, 0.020 * S].entries()) {
            const strap = makeMesh(`hatchet_collar_strap_${idx + 1}`, strapGeo, matLeather);
            strap.position.set(0, collarY + dy, 0.004 * S);
            animGroup.add(strap);
            for (const sx of [-1, 1]) {
                const cRiv = makeMesh(`hatchet_collar_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
                cRiv.position.set(sx * (L.rGripX * 1.38), collarY + dy, 0.006 * S);
                animGroup.add(cRiv);
            }
        }
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4));
        const buckle = markNamedPart(makeMesh('hatchet_collar_buckle', buckleGeo, matBrass));
        buckle.position.set(0, collarY, -(L.rGripZ * 1.48));
        animGroup.add(buckle);
        buckleGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('hatchet_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, L.pommelY - 0.022 * S, -0.018 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.028 * S, -0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('hatchet_paracord_lanyard', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.012 * S], [0.010 * S, -0.118 * S, -0.018 * S]
        ], [0.009 * S, 0.012 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // Strongly-bound sockets & physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + 0.006 * S, bitReach * 1.06], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_hatchet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}