// Asset: iron_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged iron recurve bow with wrapped grip, reflex-deflex limbs, tactical sight/stabilizer kit, and skinned ranger tassel.
export const meta = {
    id: 'iron_recurve_bow',
    name: 'Iron Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recurve_limbs', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'recurve_bow', 'ranged', 'ranger', 'iron', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironwarden Recurve', values: { rarity: 'epic', accentColor: '', bowSpan: 1.28, recurveDepth: 0.24, hasTacticalKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowSpan: 1.04, recurveDepth: 0.16, hasTacticalKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Warbow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.52, recurveDepth: 0.34, hasTacticalKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowSpan: 1.32, recurveDepth: 0.26, hasTacticalKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nomad Horsebow', values: { rarity: 'legendary', accentColor: '#FF9E2C', bowSpan: 1.20, recurveDepth: 0.31, hasTacticalKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_broadhead_arrow', 'ranger_leather_quiver', 'golden_vinyl_ranger', 'iron_hunting_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 1.04, 1.52, 1.28);
    const recurveDepth = clamp(options.recurveDepth, 0.16, 0.34, 0.24);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowSpan, recurveDepth, hasTacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#7C8794', core: '#323842', trim: '#A8B2BE', grip: '#523826', cord: '#C8BDA8', tassel: '#3B6E52', glow: '#2F81F7' },
        epic: { iron: '#5B6470', core: '#2A3038', trim: '#C89B4B', grip: '#4A3122', cord: '#D4C8B4', tassel: '#3B8C5A', glow: '#FF9E2C' },
        legendary: { iron: '#6A7482', core: '#252A33', trim: '#D9A74A', grip: '#5A3424', cord: '#E5DAC5', tassel: '#C93B4B', glow: '#FF6B2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = bowSpan * 0.5 * S;
    const riserHalfH = clamp(halfSpan * 0.31, 0.16 * S, 0.24 * S, 0.195 * S);
    const recurveD = recurveDepth * S;

    const L = strictLayout({
        S,
        halfSpan,
        riserHalfH,
        limbSpan: halfSpan - riserHalfH,
        recurveD,
        riserThickX: 0.046 * S,
        rGrip: 0.024 * S,
        gripHalfH: 0.088 * S,
        arrowLineY: 0.108 * S,
        arrowExitZ: 0.082 * S,
        stringZ: -recurveD * 0.92 - 0.018 * S,
        rString: 0.0055 * S,
        rRivet: 0.009 * S,
        rRing: 0.018 * S,
        rSight: 0.032 * S,
        rStab: 0.011 * S
    });

    const matIron = makeMat('mat_bow_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matTrim = makeMat('mat_bow_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCord = makeMat('mat_bow_cord', 'cloth_accent', { color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.iron);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_trim) matByName.mat_bow_trim.color.set(p.trim);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.30);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    const riserPts = [
        [-0.022 * S, -L.riserHalfH],
        [0.052 * S, -L.riserHalfH],
        [0.064 * S, -L.riserHalfH * 0.68],
        [0.032 * S, -L.gripHalfH],
        [0.024 * S, 0],
        [0.034 * S, L.gripHalfH],
        [0.068 * S, L.riserHalfH * 0.68],
        [0.052 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH],
        [-0.012 * S, L.riserHalfH * 0.56],
        [-0.024 * S, 0],
        [-0.012 * S, -L.riserHalfH * 0.56]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    for (const sy of [-1, 1]) {
        const recessGeo = makeRecessedPanel(L.riserThickX + 0.008 * S, L.riserHalfH * 0.36, 0.044 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
        const recess = makeMesh(`bow_riser_recess_${sy > 0 ? 'u' : 'l'}`, recessGeo, matIron);
        recess.position.set(0, sy * L.riserHalfH * 0.68, 0.026 * S);
        animGroup.add(recess);
        recessGeo.dispose();
    }

    const gripProfile = [
        [0, -L.gripHalfH],
        [L.rGrip * 0.96, -L.gripHalfH],
        [L.rGrip * 1.12, -L.gripHalfH * 0.45],
        [L.rGrip * 1.04, 0],
        [L.rGrip * 1.14, L.gripHalfH * 0.45],
        [L.rGrip * 0.96, L.gripHalfH],
        [0, L.gripHalfH]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 16, [1.0, 1.0, 1.18]);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => {
        const u = Math.abs(y) / L.gripHalfH;
        return L.rGrip * (1.10 - 0.12 * u * u) * 1.12;
    }, -L.gripHalfH * 0.88, L.gripHalfH * 0.88, {
        turns: 5.5, samples: 64, thickness: 0.005 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('bow_grip_wrap', wrapGeo, matGrip));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.18, 0.022 * S, 0.068 * S, 0.007 * S, 2, 2.5));
        const col = makeMesh(`bow_grip_collar_${sy > 0 ? 'u' : 'l'}`, colGeo, matTrim);
        col.position.set(0, sy * (L.gripHalfH + 0.006 * S), 0.004 * S);
        animGroup.add(col);
        colGeo.dispose();
    }

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const shelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matIron));
    shelf.position.set(L.riserThickX * 0.50 + 0.007 * S, L.arrowLineY - 0.014 * S, 0.016 * S);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const padGeo = makeRoundedBox(0.008 * S, 0.040 * S, 0.044 * S, 0.003 * S, 2, 2.4);
    const strikePad = makeMesh('bow_strike_plate', padGeo, matGrip);
    strikePad.position.set(L.riserThickX * 0.50 + 0.002 * S, L.arrowLineY + 0.006 * S, 0.016 * S);
    animGroup.add(strikePad);
    padGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const upperTips = [];
    const lowerTips = [];

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'u' : 'l';
        const ctrl = [
            new THREE.Vector3(0, sy * (L.riserHalfH - 0.016 * S), 0.020 * S),
            new THREE.Vector3(0, sy * (L.riserHalfH + L.limbSpan * 0.24), 0.044 * S),
            new THREE.Vector3(0, sy * (L.riserHalfH + L.limbSpan * 0.56), -L.recurveD * 0.34),
            new THREE.Vector3(0, sy * (L.riserHalfH + L.limbSpan * 0.84), -L.recurveD * 0.92),
            new THREE.Vector3(0, sy * L.halfSpan, -L.recurveD * 0.74)
        ];
        const curve = new THREE.CatmullRomCurve3(ctrl, false, 'centripetal', 0.5);
        const segCount = 16;
        const limbPts = [];
        const limbRadii = [];
        const spinePts = [];
        const spineRadii = [];

        for (let i = 0; i <= segCount; i++) {
            const t = i / segCount;
            const p = curve.getPoint(t);
            limbPts.push([p.x, p.y, p.z]);
            const wScale = 1.0 - 0.52 * Math.pow(t, 1.15);
            limbRadii.push(0.025 * S * wScale);
            if (t >= 0.04 && t <= 0.94) {
                spinePts.push([p.x, p.y, p.z + 0.009 * S * wScale]);
                spineRadii.push(0.0085 * S * (1.0 - 0.45 * t));
            }
        }

        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, limbRadii, 20, 8, {
            profile: 'rect', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true
        }), 0.14);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matIron));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, 16, 6, {
            profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, 1], capEnds: true
        }), 0.12);
        animGroup.add(makeMesh(`bow_limb_spine_${tag}`, spineGeo, matCore));
        spineGeo.dispose();

        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.24, 0.064 * S, 0.088 * S, 0.011 * S, 2, 2.5));
        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${tag}`, pocketGeo, matTrim));
        pocket.position.set(0, sy * (L.riserHalfH - 0.006 * S), 0.018 * S);
        animGroup.add(pocket);
        pocketGeo.dispose();

        const dampGeo = makeRoundedBox(L.riserThickX * 0.94, 0.026 * S, 0.028 * S, 0.007 * S, 2, 2.4);
        const damp = makeMesh(`bow_limb_dampener_${tag}`, dampGeo, matGrip);
        damp.position.set(0, sy * (L.riserHalfH + 0.022 * S), 0.004 * S);
        animGroup.add(damp);
        dampGeo.dispose();

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`bow_pocket_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            bolt.position.set(sx * (L.riserThickX * 0.64), sy * (L.riserHalfH - 0.006 * S), 0.022 * S);
            animGroup.add(bolt);
        }

        for (const [idx, uBand] of [0.34, 0.72].entries()) {
            const pB = curve.getPoint(uBand);
            const tanB = curve.getTangent(uBand).normalize();
            const bandW = 0.056 * S * (1.0 - 0.45 * uBand);
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.022 * S, 0.028 * S, 0.005 * S, 2, 2.5));
            const band = makeMesh(`bow_limb_band_${tag}_${idx + 1}`, bandGeo, idx === 0 ? matTrim : matCore);
            band.position.copy(pB);
            band.rotation.x = Math.atan2(tanB.z, tanB.y);
            animGroup.add(band);
            bandGeo.dispose();
        }

        const pTip = curve.getPoint(1.0);
        const pKnee = curve.getPoint(0.84);
        const nockPts = [
            [-0.018 * S, -0.022 * S],
            [0.016 * S, -0.018 * S],
            [0.024 * S, 0.016 * S],
            [0.006 * S, 0.036 * S],
            [-0.012 * S, 0.026 * S],
            [-0.004 * S, 0.006 * S],
            [-0.022 * S, 0.002 * S]
        ];
        const nockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nockPts, 0.024 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const nock = markNamedPart(makeMesh(`bow_siyah_nock_${tag}`, nockGeo, matTrim));
        nock.position.set(0, pTip.y, pTip.z);
        if (sy < 0) nock.rotation.x = Math.PI;
        animGroup.add(nock);
        nockGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.011 * S, 0.0042 * S, 6, 12);
        const nockLoop = makeMesh(`bow_string_loop_${tag}`, loopGeo, matCord);
        nockLoop.position.set(0, pTip.y + sy * 0.006 * S, pTip.z - 0.006 * S);
        nockLoop.rotation.y = Math.PI * 0.5;
        animGroup.add(nockLoop);
        loopGeo.dispose();

        if (sy > 0) {
            upperTips.push([0, pTip.y + 0.005 * S, pTip.z - 0.007 * S], [0, pKnee.y, L.stringZ]);
        } else {
            lowerTips.push([0, pKnee.y, L.stringZ], [0, pTip.y - 0.005 * S, pTip.z - 0.007 * S]);
        }
    }
    rivetGeo.dispose();

    const stringPts = [upperTips[0], upperTips[1], [0, L.arrowLineY, L.stringZ], lowerTips[0], lowerTips[1]];
    const stringGeo = makeTaperedTube(stringPts, L.rString, 18, 6, { profile: 'round', capEnds: true });
    const stringMesh = markNamedPart(makeMesh('bow_string_main', stringGeo, matCord));
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const servingGeo = makeTaperedTube([
        [0, L.arrowLineY + 0.075 * S, L.stringZ],
        [0, L.arrowLineY - 0.075 * S, L.stringZ]
    ], L.rString * 1.72, 6, 8, { profile: 'round', capEnds: true });
    const servingMesh = markNamedPart(makeMesh('bow_center_serving', servingGeo, matGrip));
    animGroup.add(servingMesh);
    servingGeo.dispose();

    const drawStringPivot = markNamedPart(mountPivotAtLocal('draw_string_pivot', animGroup, [0, L.arrowLineY, L.stringZ], {
        role: 'draw_string', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.34 * S, 0] }
    }));
    for (const sy of [-1, 1]) {
        const beadGeo = makeLatheProfile([
            [0, -0.006 * S], [0.011 * S, -0.005 * S], [0.012 * S, 0], [0.011 * S, 0.005 * S], [0, 0.006 * S]
        ], 10);
        const bead = makeMesh(`bow_nock_bead_${sy > 0 ? 'u' : 'l'}`, beadGeo, matTrim);
        bead.position.set(0, sy * 0.012 * S, 0);
        drawStringPivot.add(bead);
        beadGeo.dispose();
    }

    const crestY = L.riserHalfH * 0.80;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.035 * S, 0.008 * S], [0.028 * S, 0.016 * S], [0, 0.016 * S]
    ], 14));
    const bezel = markNamedPart(makeMesh('bow_crest_bezel', bezelGeo, matTrim));
    bezel.position.set(0, crestY, 0.056 * S);
    bezel.rotation.x = Math.PI * 0.5;
    animGroup.add(bezel);
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.lineTo(w * 0.5, h * 0.58);
        ctx2d.lineTo(w * 0.28, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('bow_crest_decal', bezel, crestMat, [0.048 * S, 0.048 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -L.riserHalfH * 0.56, 0.058 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('bow_core_gem', coreGeo, matGem, false));
    coreGeo.dispose();

    if (hasTacticalKit) {
        const sightBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.046 * S, 0.005 * S, 2, 2.5));
        const sightBracket = markNamedPart(makeMesh('bow_sight_bracket', sightBracketGeo, matCore));
        sightBracket.position.set(L.riserThickX * 0.50 + 0.022 * S, L.arrowLineY + 0.056 * S, 0.052 * S);
        animGroup.add(sightBracket);
        sightBracketGeo.dispose();

        const hoodGeo = new THREE.TorusGeometry(L.rSight, 0.0065 * S, 8, 16);
        const sightHood = markNamedPart(makeMesh('bow_sight_hood', hoodGeo, matTrim));
        sightHood.position.set(L.riserThickX * 0.50 + 0.044 * S, L.arrowLineY + 0.056 * S, 0.072 * S);
        animGroup.add(sightHood);
        hoodGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const aimPin = markNamedPart(makeMesh('bow_sight_aim_pin', pinGeo, matGem, false));
        aimPin.position.set(L.riserThickX * 0.50 + 0.044 * S, L.arrowLineY + 0.056 * S, 0.072 * S);
        animGroup.add(aimPin);
        pinGeo.dispose();

        const forkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [L.riserThickX * 0.50 + 0.008 * S, L.arrowLineY - 0.010 * S, 0.036 * S],
            [L.riserThickX * 0.50 + 0.018 * S, L.arrowLineY - 0.002 * S, 0.058 * S]
        ], [0.006 * S, 0.004 * S], 6, 6, { profile: 'round', capEnds: true }));
        animGroup.add(makeMesh('bow_arrow_rest_fork', forkGeo, matTrim));
        forkGeo.dispose();

        const stabY = -L.riserHalfH * 0.72;
        const stabRodGeo = makeLatheProfile([
            [0, 0], [L.rStab * 1.45, 0], [L.rStab * 1.25, 0.025 * S],
            [L.rStab, 0.035 * S], [L.rStab * 0.92, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const stabRod = markNamedPart(makeMesh('bow_stabilizer_rod', stabRodGeo, matCore));
        stabRod.position.set(0, stabY, 0.048 * S);
        stabRod.rotation.x = Math.PI * 0.5;
        animGroup.add(stabRod);
        stabRodGeo.dispose();

        const stabColGeo = makeLatheProfile([
            [0, 0], [L.rStab * 1.65, 0], [L.rStab * 1.65, 0.022 * S], [0, 0.022 * S]
        ], 12);
        const stabCol = makeMesh('bow_stabilizer_collar', stabColGeo, matTrim);
        stabCol.position.set(0, stabY, 0.155 * S);
        stabCol.rotation.x = Math.PI * 0.5;
        animGroup.add(stabCol);
        stabColGeo.dispose();

        const stabWeightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rStab * 1.95, 0.008 * S], [L.rStab * 2.05, 0.032 * S],
            [L.rStab * 1.45, 0.054 * S], [0, 0.062 * S]
        ], 14));
        const stabWeight = markNamedPart(makeMesh('bow_stabilizer_weight', stabWeightGeo, matIron));
        stabWeight.position.set(0, stabY, 0.172 * S);
        stabWeight.rotation.x = Math.PI * 0.5;
        animGroup.add(stabWeight);
        stabWeightGeo.dispose();
    }

    if (roleProfile.enableTasselOrPlume !== false) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matTrim);
        tasselRing.position.set(0, -L.riserHalfH - 0.006 * S, 0.042 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.016 * S, 0.042 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0], [0.008 * S, -0.065 * S, 0.010 * S], [0.014 * S, -0.140 * S, 0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowLineY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowLineY, L.arrowExitZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('tip_fx', animGroup, [0, L.halfSpan, -L.recurveD * 0.74], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}