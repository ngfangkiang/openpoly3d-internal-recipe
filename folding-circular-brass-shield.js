// Asset: folding_circular_brass_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Articulated 3-panel folding circular brass buckler with central lathe boss, compass filigree, and rear forearm rig.
// Pivot: grip-center [0,0,0] | Front: +Z | Rig: handheld_showcase (wing_l_pivot, wing_r_pivot, core_pivot)

export const meta = {
    id: 'folding_circular_brass_shield',
    name: 'Folding Circular Brass Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'folding_wings', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'brass', 'folding', 'clockwork', 'paladin', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'aged_bronze', 'royal_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Deployed Brass Buckler', values: { finish: 'burnished_brass', accentColor: '', shieldRadius: 0.36, foldAmount: 0.0, hasRimSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folded Guard', values: { finish: 'aged_bronze', accentColor: '', shieldRadius: 0.28, foldAmount: 0.85, hasRimSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Aegis Pavise', values: { finish: 'royal_gilt', accentColor: '', shieldRadius: 0.46, foldAmount: 0.0, hasRimSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Night Shield', values: { finish: 'burnished_brass', accentColor: '#00E5FF', shieldRadius: 0.39, foldAmount: 0.25, hasRimSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Half-Folded', values: { finish: 'royal_gilt', accentColor: '#FF9E2C', shieldRadius: 0.33, foldAmount: 0.60, hasRimSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clockwork_brass_rapier', 'aegis_paladin_helm', 'brass_gear_buckler_stand', 'steampunk_engineer_gauntlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['burnished_brass', 'aged_bronze', 'royal_gilt'], 'burnished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.46, 0.36);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shieldRadius, foldAmount, hasRimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'royal_gilt' ? 'legendary' : (finish === 'burnished_brass' ? 'epic' : 'rare')
    });

    const PALETTES = {
        burnished_brass: { brass: '#D4A24C', trim: '#E6C275', dark: '#3E332B', leather: '#5A3A22', pad: '#6E2B32', glow: '#FF9E2C' },
        aged_bronze: { brass: '#A97848', trim: '#C89B63', dark: '#2F2C2A', leather: '#463022', pad: '#2E4A42', glow: '#4ADEDE' },
        royal_gilt: { brass: '#E2B654', trim: '#F4D88A', dark: '#323846', leather: '#4D2C20', pad: '#284B8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.burnished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const centerHalfW = rShield * 0.40;
    const chordY = Math.sqrt(Math.max(0.0001, rShield * rShield - centerHalfW * centerHalfW));
    const maxFoldRad = THREE.MathUtils.degToRad(74);
    const foldRad = foldAmount * maxFoldRad;

    const L = strictLayout({
        S,
        rShield,
        centerHalfW,
        chordY,
        plateZ: 0.074 * S,
        plateThick: 0.022 * S,
        backFrameZ: 0.058 * S,
        backFrameThick: 0.012 * S,
        rimZ: 0.088 * S,
        rimThick: 0.014 * S,
        rimWidth: Math.max(0.036 * S, rShield * 0.115),
        hingeGap: 0.004 * S,
        hingeZ: 0.068 * S,
        hingeY: chordY * 0.56,
        rHinge: 0.016 * S,
        rBoss: rShield * 0.27,
        bossBaseZ: 0.080 * S,
        bossTipZ: 0.146 * S,
        rGrip: 0.018 * S,
        gripLen: 0.165 * S,
        padZ: 0.047 * S,
        padThick: 0.022 * S,
        foldRad
    });

    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_shield_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPad = makeMat('mat_shield_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.burnished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_dark) matByName.mat_shield_dark.color.set(p.dark);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_pad) matByName.mat_shield_pad.color.set(p.pad);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.32);
            setNightEmissive(matByName.mat_shield_core, g, 1.55);
        }
    });

    const buildCenterBandPoints = (radius, halfW, steps = 10) => {
        const pts = [];
        const aEdge = Math.asin(Math.min(0.98, halfW / radius));
        for (let i = 0; i <= steps; i++) {
            const ang = -Math.PI * 0.5 - aEdge + (2 * aEdge * i) / steps;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        for (let i = 0; i <= steps; i++) {
            const ang = Math.PI * 0.5 - aEdge + (2 * aEdge * i) / steps;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const buildArcStripPoints = (rIn, rOut, aStart, aEnd, shiftX = 0, steps = 12) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const a = aStart + ((aEnd - aStart) * i) / steps;
            pts.push([Math.cos(a) * rOut - shiftX, Math.sin(a) * rOut]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = aStart + ((aEnd - aStart) * i) / steps;
            pts.push([Math.cos(a) * rIn - shiftX, Math.sin(a) * rIn]);
        }
        return pts;
    };

    const buildWingSegmentPoints = (side, radius, seamX, gap, steps = 14) => {
        const pts = [];
        const xCut = seamX + gap;
        const aMax = Math.acos(Math.min(0.98, xCut / radius));
        if (side > 0) {
            for (let i = 0; i <= steps; i++) {
                const a = -aMax + (2 * aMax * i) / steps;
                pts.push([Math.cos(a) * radius - seamX, Math.sin(a) * radius]);
            }
        } else {
            for (let i = 0; i <= steps; i++) {
                const a = Math.PI - aMax + (2 * aMax * i) / steps;
                pts.push([Math.cos(a) * radius + seamX, Math.sin(a) * radius]);
            }
        }
        return pts;
    };

    // 1. Center Spine Assembly (Front brass dish, dark backing frame, top/bottom rims)
    const centerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildCenterBandPoints(L.rShield, L.centerHalfW, 10),
        L.plateThick, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ), 0.14);
    const centerPlate = markNamedPart(makeMesh('shield_center_plate', centerPlateGeo, matBrass));
    centerPlate.position.set(0, 0, L.plateZ);
    animGroup.add(centerPlate);
    centerPlateGeo.dispose();

    const centerBackGeo = makeBeveledExtrude(
        buildCenterBandPoints(L.rShield - 0.018 * S, L.centerHalfW - 0.012 * S, 8),
        L.backFrameThick, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    );
    const centerBack = markNamedPart(makeMesh('shield_center_backing', centerBackGeo, matDark));
    centerBack.position.set(0, 0, L.backFrameZ);
    animGroup.add(centerBack);
    centerBackGeo.dispose();

    const centerArcHalf = Math.asin(Math.min(0.96, (L.centerHalfW - 0.004 * S) / L.rShield));
    for (const sy of [-1, 1]) {
        const aMid = sy > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            buildArcStripPoints(L.rShield - L.rimWidth, L.rShield + 0.005 * S, aMid - centerArcHalf, aMid + centerArcHalf, 0, 10),
            L.rimThick, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
        ), 0.16);
        const rimMesh = markNamedPart(makeMesh(`shield_center_rim_${sy > 0 ? 'top' : 'bot'}`, rimGeo, matTrim));
        rimMesh.position.set(0, 0, L.rimZ);
        animGroup.add(rimMesh);
        rimGeo.dispose();
    }

    // 2. Central Lathe Boss, Collar Ring & Rotating Energy Core
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.18, 0],
        [L.rBoss * 1.18, 0.012 * S],
        [L.rBoss * 0.96, 0.018 * S],
        [L.rBoss * 0.86, 0.036 * S],
        [L.rBoss * 0.62, 0.056 * S],
        [L.rBoss * 0.42, 0.064 * S],
        [0, 0.066 * S]
    ], 24, null, 38), 0.15);
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('shield_center_boss', bossGeo, matTrim));
    bossMesh.position.set(0, 0, L.bossBaseZ);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rBoss * 1.12, 0.009 * S, 8, 24);
    const collarRing = makeMesh('shield_boss_collar', collarRingGeo, matDark);
    collarRing.position.set(0, 0, L.bossBaseZ + 0.012 * S);
    animGroup.add(collarRing);
    collarRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossTipZ + 0.002 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.34, 0)));
    gemGeo.scale(1.0, 1.0, 0.62);
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rBoss * 0.38, 0.007 * S, 8, 16);
    const bezelRing = makeMesh('shield_core_bezel', bezelRingGeo, matDark);
    bezelRing.position.set(0, 0, L.bossTipZ - 0.004 * S);
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    // 3. Upper Unobstructed Medallion Plaque + 512px Circular Compass Filigree Decal
    const rMedallion = Math.min(L.centerHalfW * 0.56, L.rShield * 0.18);
    const medallionY = L.rShield * 0.58;
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rMedallion * 1.08, 0],
        [rMedallion * 1.08, 0.008 * S],
        [rMedallion * 0.98, 0.012 * S],
        [0, 0.012 * S]
    ], 20, null, 35), 0.12);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('shield_crest_plaque', medallionGeo, matDark));
    medallionMesh.position.set(0, medallionY, L.plateZ + L.plateThick * 0.5 - 0.002 * S);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shield_compass_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? rad * 0.78 : rad * 0.50;
            const spread = i % 2 === 0 ? 0.18 : 0.14;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a - spread) * rad * 0.24, cy + Math.sin(a - spread) * rad * 0.24);
            ctx2d.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
            ctx2d.lineTo(cx + Math.cos(a + spread) * rad * 0.24, cy + Math.sin(a + spread) * rad * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('shield_crest_decal', medallionMesh, crestDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower spine brass locking clasp & center rivets
    const lowerClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerHalfW * 0.82, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.4));
    const lowerClasp = markNamedPart(makeMesh('shield_lower_clasp', lowerClaspGeo, matTrim));
    lowerClasp.position.set(0, -medallionY, L.plateZ + L.plateThick * 0.5 + 0.004 * S);
    animGroup.add(lowerClasp);
    lowerClaspGeo.dispose();

    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        const riv = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(a) * L.rBoss * 1.02, Math.sin(a) * L.rBoss * 1.02, L.bossBaseZ + 0.014 * S);
        animGroup.add(riv);
    }

    // 4. Articulated Left & Right Folding Wings (Zeroed Pivots + Offset Preview Sink)
    const wingOffsets = {};
    const hingePinGeo = makeLatheProfile([
        [0, -0.044 * S],
        [L.rHinge * 0.72, -0.044 * S],
        [L.rHinge * 0.72, -0.036 * S],
        [L.rHinge * 0.48, -0.034 * S],
        [L.rHinge * 0.48, 0.034 * S],
        [L.rHinge * 0.72, 0.036 * S],
        [L.rHinge * 0.72, 0.044 * S],
        [0, 0.044 * S]
    ], 12, null, 35);
    const knuckleFixedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHinge * 2.2, 0.032 * S, L.rHinge * 2.1, 0.007 * S, 2, 2.4));
    const knuckleWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4));

    for (const side of [1, -1]) {
        const tag = side > 0 ? 'l' : 'r';
        const seamX = side * L.centerHalfW;

        // Fixed hinge barrels anchored on center plate
        for (const sy of [-1, 1]) {
            const hy = sy * L.hingeY;
            const kn = makeMesh(`shield_hinge_fixed_${tag}_${sy > 0 ? 't' : 'b'}`, knuckleFixedGeo, matDark);
            kn.position.set(seamX - side * 0.008 * S, hy, L.hingeZ + 0.002 * S);
            animGroup.add(kn);

            const pin = makeMesh(`shield_hinge_pin_${tag}_${sy > 0 ? 't' : 'b'}`, hingePinGeo, matTrim);
            pin.position.set(seamX, hy, L.hingeZ + 0.002 * S);
            animGroup.add(pin);
        }

        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [seamX, 0, L.hingeZ], {
            role: 'folding_wing', order: 'XYZ', axes: ['y'],
            limitsDeg: side > 0 ? { y: [-5, 115] } : { y: [-115, 5] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, side * L.foldRad, 0] });
        wingOffsets[tag] = wingOffset;

        const dzPlate = L.plateZ - L.hingeZ;
        const dzBack = L.backFrameZ - L.hingeZ;
        const dzRim = L.rimZ - L.hingeZ;

        // Wing brass plate
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            buildWingSegmentPoints(side, L.rShield, L.centerHalfW, L.hingeGap, 14),
            L.plateThick, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
        ), 0.14);
        const wingMesh = markNamedPart(makeMesh(`shield_wing_${tag}_plate`, wingGeo, matBrass));
        wingMesh.position.set(0, 0, dzPlate);
        wingOffset.add(wingMesh);
        wingGeo.dispose();

        // Wing dark inner backing
        const wingBackGeo = makeBeveledExtrude(
            buildWingSegmentPoints(side, L.rShield - 0.018 * S, L.centerHalfW, L.hingeGap + 0.010 * S, 12),
            L.backFrameThick, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
        );
        const wingBack = makeMesh(`shield_wing_${tag}_backing`, wingBackGeo, matDark);
        wingBack.position.set(0, 0, dzBack);
        wingOffset.add(wingBack);
        wingBackGeo.dispose();

        // Wing outer brass rim arc
        const aMaxRim = Math.acos(Math.min(0.96, (L.centerHalfW + L.hingeGap + 0.004 * S) / L.rShield));
        const aStart = side > 0 ? -aMaxRim : Math.PI - aMaxRim;
        const aEnd = side > 0 ? aMaxRim : Math.PI + aMaxRim;
        const wingRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            buildArcStripPoints(L.rShield - L.rimWidth, L.rShield + 0.005 * S, aStart, aEnd, seamX, 14),
            L.rimThick, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
        ), 0.16);
        const wingRim = markNamedPart(makeMesh(`shield_wing_${tag}_rim`, wingRimGeo, matTrim));
        wingRim.position.set(0, 0, dzRim);
        wingOffset.add(wingRim);
        wingRimGeo.dispose();

        // Moving hinge straps bridging wing leaf to hinge pin
        for (const sy of [-1, 1]) {
            const hy = sy * L.hingeY;
            for (const subY of [-0.022 * S, 0.022 * S]) {
                const strap = makeMesh(`shield_wing_${tag}_hinge_strap_${sy > 0 ? 't' : 'b'}_${subY > 0 ? 'u' : 'd'}`, knuckleWingGeo, matTrim);
                strap.position.set(side * 0.024 * S, hy + subY, dzPlate + 0.002 * S);
                wingOffset.add(strap);
            }
        }

        // Front domed perimeter rivets on wing rim
        const rRivArc = L.rShield - L.rimWidth * 0.48;
        for (let i = 0; i < 5; i++) {
            const t = (i + 0.5) / 5;
            const a = aStart + (aEnd - aStart) * t;
            const rx = Math.cos(a) * rRivArc - seamX;
            const ry = Math.sin(a) * rRivArc;
            const riv = makeMesh(`shield_wing_${tag}_rivet_${i}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, dzRim + L.rimThick * 0.5 + 0.002 * S);
            wingOffset.add(riv);
        }

        // Rear horizontal stiffening rib on wing back (-Z)
        const wingSpan = L.rShield - L.centerHalfW - 0.036 * S;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingSpan, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4));
        const ribMesh = makeMesh(`shield_wing_${tag}_rear_rib`, ribGeo, matTrim);
        ribMesh.position.set(side * (wingSpan * 0.5 + 0.014 * S), 0, dzBack - 0.008 * S);
        wingOffset.add(ribMesh);
        ribGeo.dispose();

        // Optional structural rim deflector fins (hasRimSpikes knob)
        if (hasRimSpikes) {
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.018 * S, -0.024 * S],
                [0.034 * S, -0.010 * S],
                [0.042 * S, 0],
                [0.034 * S, 0.010 * S],
                [-0.018 * S, 0.024 * S]
            ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
            for (const angDeg of [-38, 0, 38]) {
                const a = side > 0 ? THREE.MathUtils.degToRad(angDeg) : Math.PI + THREE.MathUtils.degToRad(angDeg);
                const fin = makeMesh(`shield_wing_${tag}_fin_${angDeg}`, finGeo, matTrim);
                fin.position.set(Math.cos(a) * (L.rShield - 0.004 * S) - seamX, Math.sin(a) * (L.rShield - 0.004 * S), dzPlate + 0.004 * S);
                fin.rotation.z = a;
                wingOffset.add(fin);
            }
            finGeo.dispose();
        }
    }

    hingePinGeo.dispose();
    knuckleFixedGeo.dispose();
    knuckleWingGeo.dispose();
    rivetGeo.dispose();

    // 5. Rear (-Z) Ergonomic Grip at [0, 0, 0], Padded Forearm Cushion & Twin Leather Straps
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.18, -L.gripLen * 0.5],
        [L.rGrip * 1.18, -L.gripLen * 0.40],
        [L.rGrip * 0.92, -L.gripLen * 0.34],
        [L.rGrip * 1.05, 0],
        [L.rGrip * 0.92, L.gripLen * 0.34],
        [L.rGrip * 1.18, L.gripLen * 0.40],
        [L.rGrip * 1.18, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 16, null, 35);
    const gripCore = markNamedPart(makeMesh('shield_grip_bar', gripCoreGeo, matLeather));
    gripCore.position.set(0, 0, 0);
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.34, L.gripLen * 0.34, {
        turns: 4.5, samples: 48, thickness: 0.004 * S, width: 0.015 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matPad);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    // Twin cast-bronze grip brackets anchoring [0, ±gripLen*0.48, 0] into rear center backing
    for (const sy of [-1, 1]) {
        const yEnd = sy * L.gripLen * 0.48;
        const yMount = sy * (L.gripLen * 0.62);
        makeStrutBetween(
            `shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`,
            [0, yEnd, 0],
            [0, yMount, L.backFrameZ],
            [0.013 * S, 0.015 * S],
            matDark,
            { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4));
        const cap = makeMesh(`shield_grip_mount_${sy > 0 ? 'top' : 'bot'}`, capGeo, matTrim);
        cap.position.set(0, yMount, L.backFrameZ - 0.006 * S);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // Quilted forearm cushion behind center plate (leaves clear knuckle room around [0, 0, 0])
    const padGeo = makeRoundedBox(L.centerHalfW * 1.48, L.chordY * 1.15, L.padThick, 0.016 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_arm_cushion', padGeo, matPad));
    armPad.position.set(0, 0, L.padZ);
    animGroup.add(armPad);
    padGeo.dispose();

    // Twin arched leather forearm straps + brass buckles on -Z rear face
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const strapY = sy * Math.min(L.chordY * 0.56, 0.165 * S);
        const strapHalfX = L.centerHalfW * 0.72;
        const strapGeo = makeTaperedTube([
            [-strapHalfX, strapY, L.backFrameZ],
            [-strapHalfX * 0.85, strapY, -0.028 * S],
            [0, strapY, -0.052 * S],
            [strapHalfX * 0.85, strapY, -0.028 * S],
            [strapHalfX, strapY, L.backFrameZ]
        ], [0.015 * S, 0.016 * S, 0.016 * S, 0.016 * S, 0.015 * S], 18, 8, {
            profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
        });
        const strapMesh = markNamedPart(makeMesh(`shield_forearm_strap_${sy > 0 ? 'upper' : 'lower'}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${sy > 0 ? 'upper' : 'lower'}`, buckleGeo, matTrim);
        buckle.position.set(strapHalfX * 0.52, strapY, -0.044 * S);
        buckle.rotation.y = 0.42;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossTipZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider([centerPlate, bossMesh, gripCore], { name: 'col_shield_center', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(wingOffsets.l, { name: 'col_shield_wing_l', type: 'box', parentNode: wingOffsets.l, layer: 'equipment' });
    addAutoCollider(wingOffsets.r, { name: 'col_shield_wing_r', type: 'box', parentNode: wingOffsets.r, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}