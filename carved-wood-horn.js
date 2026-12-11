// Asset: carved_wood_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted curved wooden war & hunting horn with fluted body, brass/silver bands,
// optional carved cradle stand, leather carry sling + skinned tassel, and glowing rune core.

export const meta = {
    id: 'carved_wood_horn',
    name: 'Carved Wood Horn',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_signal_horn'],
    sceneTags: ['wood', 'horn', 'warhorn', 'loot', 'pickup', 'nordic', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'ebony_silver', 'birch_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornCurve: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasCarryingStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger War Horn',
            values: { woodFinish: 'oak_brass', accentColor: '', hornCurve: 1.0, hasCradleStand: true, hasCarryingStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Belt Horn',
            values: { woodFinish: 'birch_amber', accentColor: '', hornCurve: 0.75, hasCradleStand: false, hasCarryingStrap: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Chieftain Great Horn',
            values: { woodFinish: 'ebony_silver', accentColor: '', hornCurve: 1.30, hasCradleStand: true, hasCarryingStrap: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Runic Night Horn',
            values: { woodFinish: 'ebony_silver', accentColor: '#00E5FF', hornCurve: 1.05, hasCradleStand: true, hasCarryingStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Hunting Horn',
            values: { woodFinish: 'oak_brass', accentColor: '#FF9E2C', hornCurve: 1.15, hasCradleStand: false, hasCarryingStrap: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_wooden_shield', 'ranger_leather_quiver', 'nordic_mead_tankard', 'carved_totem_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_brass', 'ebony_silver', 'birch_amber'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornCurve = clamp(options.hornCurve, 0.75, 1.30, 1.0);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasCarryingStrap = options.hasCarryingStrap !== undefined ? Boolean(options.hasCarryingStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, hornCurve, hasCradleStand, hasCarryingStrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: woodFinish === 'ebony_silver' ? 'epic' : 'rare'
    });

    const PALETTES = {
        oak_brass: { wood: '#9C6B3F', woodDark: '#6E4726', metal: '#D4A24C', leather: '#5A3A22', bone: '#EFE3CC', glow: '#FF9E2C' },
        ebony_silver: { wood: '#4B3A32', woodDark: '#2F241F', metal: '#B8C4D0', leather: '#3B2820', bone: '#E8E2D5', glow: '#00E5FF' },
        birch_amber: { wood: '#C49A6C', woodDark: '#8B5E34', metal: '#C98A3E', leather: '#6B4226', bone: '#F5ECDA', glow: '#FF7A2F' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornCurve,
        hasCradleStand,
        hasCarryingStrap,
        hornLen: 0.44 * S,
        curveLift: 0.145 * S * hornCurve,
        rBell: 0.088 * S * (0.90 + 0.10 * hornCurve),
        rMouth: 0.017 * S,
        baseY: hasCradleStand ? 0.125 * S : 0.082 * S,
        plinthW: 0.34 * S,
        plinthH: 0.034 * S,
        plinthD: 0.145 * S,
        rGem: 0.019 * S,
        bossW: 0.056 * S,
        bossH: 0.056 * S,
        bossD: 0.016 * S
    });

    const matWood = makeMat('mat_horn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_horn_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matInterior = makeMat('mat_horn_interior', 'stone_mineral', {
        color: '#2A1B12', roughness: 0.90, metalness: 0.0
    });
    const matMetal = makeMat('mat_horn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_horn_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matBone = makeMat('mat_horn_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matRuneCore = makeMat('mat_horn_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_horn_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2E19';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F5E4C3';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.moveTo(cx - r * 0.34, cy - r * 0.16);
        ctx.lineTo(cx, cy - r * 0.48);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.16);
        ctx.moveTo(cx - r * 0.26, cy + r * 0.22);
        ctx.lineTo(cx + r * 0.26, cy - r * 0.04);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('NORD', cx, cy + r * 0.72, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_wood) matByName.mat_horn_wood.color.set(p.wood);
        if (matByName.mat_horn_wood_dark) matByName.mat_horn_wood_dark.color.set(p.woodDark);
        if (matByName.mat_horn_metal) matByName.mat_horn_metal.color.set(p.metal);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.bone);
        if (matByName.mat_horn_rune_core) {
            matByName.mat_horn_rune_core.color.set(g);
            setDayEmissive(matByName.mat_horn_rune_core, g, 0.28);
            setNightEmissive(matByName.mat_horn_rune_core, g, 1.55);
        }
    });

    const evalHornPos = (t) => {
        const x = (-0.48 + 0.96 * t) * L.hornLen;
        const y = L.baseY + L.curveLift * (Math.pow(1 - t, 1.75) * 0.92 + Math.pow(t, 2.35) * 0.48);
        const z = Math.sin(t * Math.PI) * (-0.020 * S * L.hornCurve) + Math.pow(t, 2.0) * (0.030 * S * L.hornCurve);
        return [x, y, z];
    };

    const evalHornRadius = (t) => L.rMouth + (L.rBell - L.rMouth) * Math.pow(t, 1.68);

    const evalHornFrame = (t) => {
        const eps = 0.005;
        const t0 = Math.max(0, t - eps);
        const t1 = Math.min(1, t + eps);
        const p = evalHornPos(t);
        const p0 = evalHornPos(t0);
        const p1 = evalHornPos(t1);
        const tan = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        const refZ = new THREE.Vector3(0, 0, 1);
        const up = new THREE.Vector3().crossVectors(refZ, tan).normalize();
        const side = new THREE.Vector3().crossVectors(tan, up).normalize();
        const quatY = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
        return { p, r: evalHornRadius(t), tan, up, side, quatY };
    };

    const spineSteps = 18;
    const spinePts = [];
    const spineRadii = [];
    for (let i = 0; i <= spineSteps; i++) {
        const t = i / spineSteps;
        spinePts.push(evalHornPos(t));
        spineRadii.push(evalHornRadius(t));
    }

    const bodyGeo = makeTaperedTube(spinePts, spineRadii, 22, 16, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('horn_wood_body', bodyGeo, matWood)));
    bodyGeo.dispose();

    const fluteAngles = [0.22 * Math.PI, 0.78 * Math.PI, 1.22 * Math.PI, 1.78 * Math.PI];
    for (let fi = 0; fi < fluteAngles.length; fi++) {
        const baseAng = fluteAngles[fi];
        const fPts = [];
        const fRads = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const t = 0.16 + u * 0.74;
            const fr = evalHornFrame(t);
            const ang = baseAng + u * 0.55;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const radOut = fr.r + 0.0015 * S;
            fPts.push([
                fr.p[0] + (fr.side.x * ca + fr.up.x * sa) * radOut,
                fr.p[1] + (fr.side.y * ca + fr.up.y * sa) * radOut,
                fr.p[2] + (fr.side.z * ca + fr.up.z * sa) * radOut
            ]);
            fRads.push((0.0042 + 0.0048 * u) * S);
        }
        const fGeo = makeTaperedTube(fPts, fRads, 12, 6, { profile: 'd_trim', capEnds: true });
        animGroup.add(makeMesh(`horn_flute_rib_${fi + 1}`, fGeo, matWoodDark));
        fGeo.dispose();
    }

    const bellFr = evalHornFrame(1.0);
    const bellRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBell * 0.72, -0.022 * S],
        [L.rBell * 1.03, -0.018 * S],
        [L.rBell * 1.15, 0.004 * S],
        [L.rBell * 1.12, 0.024 * S],
        [L.rBell * 0.90, 0.026 * S],
        [L.rBell * 0.76, 0.012 * S],
        [L.rBell * 0.72, -0.022 * S]
    ], 18));
    const bellRim = markNamedPart(makeMesh('horn_bell_rim', bellRimGeo, matMetal));
    bellRim.position.set(bellFr.p[0], bellFr.p[1], bellFr.p[2]);
    bellRim.quaternion.copy(bellFr.quatY);
    animGroup.add(bellRim);
    bellRimGeo.dispose();

    const bellCavityGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rBell * 0.34, -0.048 * S],
        [L.rBell * 0.78, 0.016 * S],
        [0, 0.016 * S]
    ], 16);
    const bellCavity = markNamedPart(makeMesh('horn_bell_cavity', bellCavityGeo, matInterior, false));
    bellCavity.position.set(bellFr.p[0], bellFr.p[1], bellFr.p[2]);
    bellCavity.quaternion.copy(bellFr.quatY);
    animGroup.add(bellCavity);
    bellCavityGeo.dispose();

    const mouthFr = evalHornFrame(0.0);
    const mouthCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.044 * S],
        [L.rMouth * 1.42, -0.044 * S],
        [L.rMouth * 1.48, -0.032 * S],
        [L.rMouth * 0.88, -0.016 * S],
        [L.rMouth * 1.12, 0.012 * S],
        [0, 0.012 * S]
    ], 14));
    const mouthCup = markNamedPart(makeMesh('horn_mouthpiece_cup', mouthCupGeo, matBone));
    mouthCup.position.set(mouthFr.p[0], mouthFr.p[1], mouthFr.p[2]);
    mouthCup.quaternion.copy(mouthFr.quatY);
    animGroup.add(mouthCup);
    mouthCupGeo.dispose();

    const mouthFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.002 * S],
        [L.rMouth * 1.28, 0.002 * S],
        [L.rMouth * 1.34, 0.024 * S],
        [L.rMouth * 1.24, 0.036 * S],
        [0, 0.036 * S]
    ], 14));
    const mouthFerrule = makeMesh('horn_mouthpiece_ferrule', mouthFerruleGeo, matMetal);
    mouthFerrule.position.set(mouthFr.p[0], mouthFr.p[1], mouthFr.p[2]);
    mouthFerrule.quaternion.copy(mouthFr.quatY);
    animGroup.add(mouthFerrule);
    mouthFerruleGeo.dispose();

    const bandDefs = [
        { name: 'horn_band_mouth', t: 0.22, w: 0.026 * S, rivetCount: 4 },
        { name: 'horn_band_mid', t: 0.56, w: 0.032 * S, rivetCount: 6 },
        { name: 'horn_band_bell', t: 0.86, w: 0.036 * S, rivetCount: 6 }
    ];
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    let rivetIdx = 0;
    for (const bd of bandDefs) {
        const fr = evalHornFrame(bd.t);
        const rBand = fr.r + 0.005 * S;
        const hw = bd.w * 0.5;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [fr.r * 0.85, -hw],
            [rBand, -hw],
            [rBand + 0.003 * S, -hw * 0.55],
            [rBand + 0.003 * S, hw * 0.55],
            [rBand, hw],
            [fr.r * 0.85, hw]
        ], 16));
        const bandMesh = markNamedPart(makeMesh(bd.name, bandGeo, matMetal));
        bandMesh.position.set(fr.p[0], fr.p[1], fr.p[2]);
        bandMesh.quaternion.copy(fr.quatY);
        animGroup.add(bandMesh);
        bandGeo.dispose();

        for (let ri = 0; ri < bd.rivetCount; ri++) {
            rivetIdx += 1;
            const ang = (ri / bd.rivetCount) * Math.PI * 2 + 0.35;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const rRiv = rBand + 0.0025 * S;
            const riv = makeMesh(`horn_rivet_${rivetIdx}`, rivetGeo, matMetal);
            riv.position.set(
                fr.p[0] + (fr.side.x * ca + fr.up.x * sa) * rRiv,
                fr.p[1] + (fr.side.y * ca + fr.up.y * sa) * rRiv,
                fr.p[2] + (fr.side.z * ca + fr.up.z * sa) * rRiv
            );
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestFr = evalHornFrame(0.41);
    const crestBossGeo = makeRoundedBox(L.bossW, L.bossH, L.bossD, 0.005 * S, 2, 2.35);
    const crestBoss = markNamedPart(makeMesh('horn_crest_boss', crestBossGeo, matWoodDark));
    crestBoss.position.set(crestFr.p[0], crestFr.p[1], crestFr.p[2] + crestFr.r + L.bossD * 0.12);
    animGroup.add(crestBoss);
    crestBossGeo.dispose();

    mountSurfaceDecal('horn_crest_decal', crestBoss, matCrestDecal, [L.bossW * 0.84, L.bossH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const gemFr = evalHornFrame(0.69);
    const gemCenter = [gemFr.p[0], gemFr.p[1], gemFr.p[2] + gemFr.r + 0.004 * S];
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rGem * 1.48, -0.012 * S],
        [L.rGem * 1.38, 0.006 * S],
        [L.rGem * 1.05, 0.011 * S],
        [0, 0.008 * S]
    ], 12));
    const bezelFront = markNamedPart(makeMesh('horn_rune_bezel_front', bezelGeo, matMetal));
    bezelFront.position.set(gemCenter[0], gemCenter[1], gemCenter[2]);
    bezelFront.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelFront);

    const bezelBack = makeMesh('horn_back_crest_boss', bezelGeo, matMetal);
    bezelBack.position.set(gemFr.p[0], gemFr.p[1], gemFr.p[2] - gemFr.r - 0.004 * S);
    bezelBack.rotation.x = -Math.PI * 0.5;
    animGroup.add(bezelBack);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [gemCenter[0], gemCenter[1], gemCenter[2] + 0.007 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [Math.PI * 0.5, 0, 0] });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.008 * S],
        [L.rGem * 0.98, 0],
        [L.rGem * 0.65, 0.011 * S],
        [0, 0.014 * S]
    ], 6)));
    coreOffset.add(markNamedPart(makeMesh('horn_rune_core', gemGeo, matRuneCore)));
    gemGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.006 * S],
        [L.rGem * 0.85, 0],
        [L.rGem * 0.55, 0.008 * S],
        [0, 0.010 * S]
    ], 6)));
    const backGem = makeMesh('horn_back_rune_inlay', backGemGeo, matRuneCore);
    backGem.position.set(gemFr.p[0], gemFr.p[1], gemFr.p[2] - gemFr.r - 0.010 * S);
    backGem.rotation.x = -Math.PI * 0.5;
    animGroup.add(backGem);
    backGemGeo.dispose();

    if (L.hasCradleStand) {
        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.009 * S, 2, 2.35);
        const plinth = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWoodDark));
        plinth.position.set(0.01 * S, L.plinthH * 0.5, 0.004 * S);
        animGroup.add(plinth);
        plinthGeo.dispose();

        const plinthTrimGeo = makeRoundedBox(L.plinthW - 0.018 * S, 0.012 * S, L.plinthD - 0.018 * S, 0.004 * S, 2, 2.25);
        const plinthTrim = makeMesh('stand_plinth_trim', plinthTrimGeo, matMetal);
        plinthTrim.position.set(0.01 * S, L.plinthH + 0.004 * S, 0.004 * S);
        animGroup.add(plinthTrim);
        plinthTrimGeo.dispose();

        const forkTs = [0.27, 0.73];
        const forkTops = [];
        for (let fi = 0; fi < forkTs.length; fi++) {
            const fr = evalHornFrame(forkTs[fi]);
            const stemBotY = L.plinthH - 0.010 * S;
            const stemTopY = fr.p[1] - fr.r + 0.006 * S;
            const stemTop = [fr.p[0], stemTopY, fr.p[2]];
            forkTops.push([fr.p[0], (stemBotY + stemTopY) * 0.52, fr.p[2]]);

            const stemMesh = makeStrutBetween(
                `stand_fork_stem_${fi + 1}`,
                [fr.p[0], stemBotY, fr.p[2]],
                stemTop,
                [0.016 * S, 0.013 * S],
                matWoodDark,
                { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
            );
            markNamedPart(stemMesh);

            const cradlePts = [];
            for (let k = -3; k <= 3; k++) {
                const a = (k / 3) * 1.05;
                cradlePts.push([
                    fr.p[0],
                    fr.p[1] - Math.cos(a) * (fr.r + 0.004 * S),
                    fr.p[2] + Math.sin(a) * (fr.r + 0.008 * S)
                ]);
            }
            const cradleGeo = makeTaperedTube(cradlePts, 0.011 * S, 12, 8, { profile: 'd_trim', capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`stand_cradle_fork_${fi + 1}`, cradleGeo, matWood)));
            cradleGeo.dispose();

            const collarGeo = makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0, 0.014 * S]
            ], 10);
            const collar = makeMesh(`stand_fork_collar_${fi + 1}`, collarGeo, matMetal);
            collar.position.set(fr.p[0], L.plinthH + 0.004 * S, fr.p[2]);
            animGroup.add(collar);
            collarGeo.dispose();
        }

        makeStrutBetween('stand_cross_stretcher', forkTops[0], forkTops[1], 0.010 * S, matWoodDark, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });
    }

    if (L.hasCarryingStrap) {
        const lugAFr = evalHornFrame(0.22);
        const lugBFr = evalHornFrame(0.86);
        const lugA = [
            lugAFr.p[0] + lugAFr.up.x * (lugAFr.r + 0.012 * S),
            lugAFr.p[1] + lugAFr.up.y * (lugAFr.r + 0.012 * S),
            lugAFr.p[2] + lugAFr.up.z * (lugAFr.r + 0.012 * S)
        ];
        const lugB = [
            lugBFr.p[0] + lugBFr.up.x * (lugBFr.r + 0.012 * S),
            lugBFr.p[1] + lugBFr.up.y * (lugBFr.r + 0.012 * S),
            lugBFr.p[2] + lugBFr.up.z * (lugBFr.r + 0.012 * S)
        ];

        const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
        for (const [idx, pt] of [[1, lugA], [2, lugB]]) {
            const lugRing = markNamedPart(makeMesh(`horn_strap_ring_${idx}`, ringGeo, matMetal));
            lugRing.position.set(pt[0], pt[1], pt[2]);
            animGroup.add(lugRing);
        }
        ringGeo.dispose();

        const strapPts = [];
        for (let k = 0; k <= 12; k++) {
            const u = k / 12;
            const arch = Math.sin(u * Math.PI);
            strapPts.push([
                lugA[0] + (lugB[0] - lugA[0]) * u,
                lugA[1] + (lugB[1] - lugA[1]) * u + arch * 0.068 * S,
                lugA[2] + (lugB[2] - lugA[2]) * u - arch * 0.055 * S
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 18, 6, {
            profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('horn_leather_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const midStrap = strapPts[6];
        const buckleGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.2);
        const buckle = makeMesh('horn_strap_buckle', buckleGeo, matMetal);
        buckle.position.set(midStrap[0], midStrap[1], midStrap[2]);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const tasselAnchorFr = evalHornFrame(0.84);
        const tasselStart = [
            tasselAnchorFr.p[0] - tasselAnchorFr.up.x * (tasselAnchorFr.r + 0.006 * S),
            tasselAnchorFr.p[1] - tasselAnchorFr.up.y * (tasselAnchorFr.r + 0.006 * S),
            tasselAnchorFr.p[2] - tasselAnchorFr.up.z * (tasselAnchorFr.r + 0.006 * S)
        ];
        const tasselLen = Math.min(0.082 * S, Math.max(0.042 * S, tasselStart[1] - 0.024 * S));

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, tasselStart, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S], [0.009 * S, 0.006 * S], [0.011 * S, -0.010 * S], [0, -0.010 * S]
        ], 10));
        tasselPivot.add(makeMesh('horn_tassel_cap', tasselCapGeo, matMetal));
        tasselCapGeo.dispose();

        makeSkinnedTube('horn_leather_tassel', [
            [0, -0.006 * S, 0],
            [0.004 * S, -tasselLen * 0.45, 0.003 * S],
            [0.008 * S, -tasselLen, 0.005 * S]
        ], [0.008 * S, 0.011 * S, 0.004 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
        });
    }

    const midFr = evalHornFrame(0.50);
    addSocket('pickup_center', animGroup, [midFr.p[0], midFr.p[1], midFr.p[2]], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [midFr.p[0] - 0.04 * S, midFr.p[1], midFr.p[2]], [0, 0, 0], { provides: 'tool' });
    addSocket('bell_fx', animGroup, [bellFr.p[0] + bellFr.tan.x * 0.028 * S, bellFr.p[1] + bellFr.tan.y * 0.028 * S, bellFr.p[2] + bellFr.tan.z * 0.028 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_horn_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}