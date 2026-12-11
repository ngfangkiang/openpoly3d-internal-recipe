// Asset: salmon | Pack: underwater | OpenPoly3D V1.0 Recipe
// Pacific Salmon (vinyl_chibi aquatic_flyer) with kype morph, adipose fin, operculum & river-study fin tag.
export const meta = {
    id: 'salmon',
    name: 'Pacific Salmon',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'river_migration'],
    sceneTags: ['aquatic', 'salmon', 'fish', 'underwater', 'river', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sockeye_crimson', options: ['sockeye_crimson', 'chinook_silver', 'coho_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.52, step: 0.11 },
        finSpan: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.52, step: 0.05 },
        spawningMorph: { type: 'select', group: 'structure', default: 'river_kype', options: ['ocean_sleek', 'river_kype', 'elder_hump'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sockeye River Run', values: { colorway: 'sockeye_crimson', accentColor: '', bodyLength: 1.28, finSpan: 0.40, spawningMorph: 'river_kype', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Silver Smolt', values: { colorway: 'chinook_silver', accentColor: '', bodyLength: 1.08, finSpan: 0.30, spawningMorph: 'ocean_sleek', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Spawning King', values: { colorway: 'sockeye_crimson', accentColor: '', bodyLength: 1.52, finSpan: 0.52, spawningMorph: 'elder_hump', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Rapids Run', values: { colorway: 'coho_emerald', accentColor: '#00E5FF', bodyLength: 1.30, finSpan: 0.42, spawningMorph: 'river_kype', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ocean Chinook Cruiser', values: { colorway: 'chinook_silver', accentColor: '#FF9E2C', bodyLength: 1.40, finSpan: 0.46, spawningMorph: 'ocean_sleek', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['trout_stream', 'river_otter', 'kingfisher_diver', 'kelp_reef_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeBeveledExtrude, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sockeye_crimson', 'chinook_silver', 'coho_emerald'], 'sockeye_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.52, 1.28);
    const finSpan = clamp(options.finSpan, 0.30, 0.52, 0.40);
    const spawningMorph = pick(options.spawningMorph, ['ocean_sleek', 'river_kype', 'elder_hump'], 'river_kype');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, spawningMorph, nightMode, scale: S });

    const PALETTES = {
        sockeye_crimson: {
            body: '#C93B4B', head: '#2E6F40', belly: '#E8DFD0', dorsal: '#7E2431',
            fin: '#5C2C32', ray: '#3D1E22', spot: '#2A1D22', glow: '#FF9E2C'
        },
        chinook_silver: {
            body: '#6E8FA8', head: '#345269', belly: '#E2E9F0', dorsal: '#263D52',
            fin: '#3A4F61', ray: '#243442', spot: '#1F2A36', glow: '#00E5FF'
        },
        coho_emerald: {
            body: '#C45B47', head: '#24594C', belly: '#EFE4D4', dorsal: '#1E4A40',
            fin: '#5A3D31', ray: '#3A261E', spot: '#1F332C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sockeye_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasKype = spawningMorph !== 'ocean_sleek';
    const hasHump = spawningMorph === 'elder_hump';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.20 * S,
        chestRy: (hasHump ? 0.28 : 0.24) * S,
        headLen: 0.42 * S,
        finSpan: finSpan * S,
        tailLen: 0.60 * S,
        hasKype,
        hasHump
    });

    const matBody = makeMat('mat_salmon_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.08, microKind: 'scales' });
    const matHead = makeMat('mat_salmon_head', 'organic_skin', { color: pal.head, roughness: 0.42, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_salmon_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.04 });
    const matDorsal = makeMat('mat_salmon_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.50, metalness: 0.04, microKind: 'scales' });
    const matFin = makeMat('mat_salmon_fin', 'secondary_trim', { color: pal.fin, roughness: 0.52, metalness: 0.03 });
    const matFinRay = makeMat('mat_salmon_fin_ray', 'secondary_trim', { color: pal.ray, roughness: 0.66, metalness: 0.02 });
    const matSpot = makeMat('mat_salmon_spot', 'organic_skin', { color: pal.spot, roughness: 0.72, metalness: 0.02 });
    const matTeeth = makeMat('mat_salmon_teeth', 'secondary_trim', { color: '#F5EFE0', roughness: 0.34, metalness: 0.04 });
    const matBrass = makeMat('mat_salmon_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_salmon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalTag = makeCanvasDecal('decal_salmon_tag', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = Math.max(4, w * 0.04);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#2A1D15';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R-04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sockeye_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_salmon_body) matByName.mat_salmon_body.color.set(p.body);
        if (matByName.mat_salmon_head) matByName.mat_salmon_head.color.set(p.head);
        if (matByName.mat_salmon_belly) matByName.mat_salmon_belly.color.set(p.belly);
        if (matByName.mat_salmon_dorsal) matByName.mat_salmon_dorsal.color.set(p.dorsal);
        if (matByName.mat_salmon_fin) matByName.mat_salmon_fin.color.set(p.fin);
        if (matByName.mat_salmon_fin_ray) matByName.mat_salmon_fin_ray.color.set(p.ray);
        if (matByName.mat_salmon_spot) matByName.mat_salmon_spot.color.set(p.spot);
        if (matByName.mat_salmon_glow) {
            matByName.mat_salmon_glow.color.set(g);
            setDayEmissive(matByName.mat_salmon_glow, g, 0.35);
            setNightEmissive(matByName.mat_salmon_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.56, 0.025 * S, {
        dorsalRidge: L.hasHump ? 0.14 : 0.08,
        sternalKeel: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('salmon_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.58, 0.009 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('salmon_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const dorsalBackGeo = makeCurvedPatch(sMid.rx * 1.12, L.len * 0.56, 0.009 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.84 });
    const dorsalBackMesh = makeMesh('salmon_dorsal_back', dorsalBackGeo, matDorsal);
    dorsalBackMesh.rotation.x = -Math.PI * 0.5;
    dorsalBackMesh.position.set(0, sMid.topY - 0.004 * S, -0.02 * S);
    bodyPivot.add(dorsalBackMesh);
    dorsalBackGeo.dispose();

    if (L.hasHump) {
        const sHump = torsoSpec.evalAtZ(L.halfL * 0.24);
        const humpGeo = makeSmoothBlob(0.115 * S, { scaleX: 0.82, scaleY: 0.92, scaleZ: 1.85, amp: 0.03, seed: 19 });
        const humpMesh = makeMesh('salmon_spawning_hump', humpGeo, matDorsal);
        humpMesh.position.set(0, sHump.topY - 0.038 * S, L.halfL * 0.24);
        bodyPivot.add(humpMesh);
        humpGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.54, sgn * (94 * Math.PI / 180), 0.004 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.085 * S, 0.024 * S], [sgn * 0.012 * S, 0.012 * S, -0.008 * S], [sgn * 0.006 * S, -0.055 * S, 0.012 * S], [0, -0.095 * S, 0.036 * S]],
            [0.011 * S, 0.018 * S, 0.015 * S, 0.009 * S],
            10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillMesh = makeMesh(`salmon_gill_cover_${tag}`, gillGeo, matHead);
        gillMesh.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gillMesh);
        gillGeo.dispose();

        const slitPt = torsoSpec.evalSurfaceAt(L.halfL * 0.49, sgn * (94 * Math.PI / 180), 0.002 * S);
        const slitGeo = makeTaperedTube(
            [[0, 0.072 * S, 0.014 * S], [sgn * 0.006 * S, 0, -0.006 * S], [0, -0.075 * S, 0.018 * S]],
            [0.005 * S, 0.008 * S, 0.005 * S],
            8, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const slitMesh = makeMesh(`salmon_gill_slit_${tag}`, slitGeo, matSpot);
        slitMesh.position.set(slitPt[0], slitPt[1], slitPt[2]);
        bodyPivot.add(slitMesh);
        slitGeo.dispose();

        const latPts = [];
        const latR = [];
        for (let i = 0; i <= 5; i++) {
            const z = L.halfL * (0.42 - i * 0.22);
            latPts.push(torsoSpec.evalSurfaceAt(z, sgn * (88 * Math.PI / 180), 0.003 * S));
            latR.push((0.0075 - i * 0.0006) * S);
        }
        const latGeo = makeTaperedTube(latPts, latR, 12, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        bodyPivot.add(makeMesh(`salmon_lateral_line_${tag}`, latGeo, matBelly));
        latGeo.dispose();

        const pearlZs = [L.halfL * 0.22, -L.halfL * 0.08, -L.halfL * 0.38];
        for (const [pi, pz] of pearlZs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(pz, sgn * (86 * Math.PI / 180), 0.002 * S);
            const rPearl = 0.011 * S;
            const pGeo = makeSmoothBlob(rPearl, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.9, scaleZ: 1.35, amp: 0.01, seed: 30 + pi });
            const pMesh = makeMesh(`salmon_shimmer_node_${tag}_${pi}`, pGeo, matGlow, false);
            pMesh.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    const spotCoords = [
        [L.halfL * 0.30, 32, 0.022],
        [L.halfL * 0.10, -40, 0.025],
        [-L.halfL * 0.14, 46, 0.021],
        [-L.halfL * 0.34, -34, 0.024],
        [-L.halfL * 0.52, 28, 0.019],
        [L.halfL * 0.20, 54, 0.018]
    ];
    for (const [si, [sz, sDeg, sRad]] of spotCoords.entries()) {
        const sPt = torsoSpec.evalSurfaceAt(sz, sDeg * Math.PI / 180, -0.003 * S);
        const spGeo = makeSmoothBlob(sRad * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.30, amp: 0.04, seed: 50 + si });
        const spMesh = makeMesh(`salmon_spot_${si + 1}`, spGeo, matSpot);
        spMesh.position.set(sPt[0], sPt[1], sPt[2]);
        spMesh.rotation.z = -(sDeg * Math.PI / 180);
        bodyPivot.add(spMesh);
        spGeo.dispose();
    }

    const tagAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.08, 34 * Math.PI / 180, 0.008 * S);
    const tagPinGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2);
    const tagPin = makeMesh('salmon_research_tag_pin', tagPinGeo, matBrass);
    tagPin.position.set(tagAnchor[0] - 0.006 * S, tagAnchor[1] - 0.008 * S, tagAnchor[2]);
    tagPin.rotation.set(0.12, 0, -0.45);
    bodyPivot.add(tagPin);
    tagPinGeo.dispose();

    const tagPlateGeo = makeRoundedBox(0.012 * S, 0.042 * S, 0.082 * S, 0.004 * S, 2);
    const tagPlate = makeMesh('salmon_research_tag_plate', tagPlateGeo, matBrass);
    tagPlate.position.set(tagAnchor[0] + 0.010 * S, tagAnchor[1] + 0.012 * S, tagAnchor[2] - 0.018 * S);
    tagPlate.rotation.set(-0.10, 0.16, -0.32);
    bodyPivot.add(tagPlate);
    tagPlateGeo.dispose();
    mountSurfaceDecal('salmon_tag_label', tagPlate, decalTag, [0.068 * S, 0.032 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.24 * S,
        snoutW: 0.17 * S,
        snoutH: 0.15 * S,
        snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('salmon_head', makeCreatureHeadLoft(headSpec), matHead));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHead, trim: matFin, teeth: matTeeth },
        {
            archetypeRole: 'abyssal_predator',
            irisColor: glowHex,
            fangPairs: L.hasKype ? 2 : 1,
            jawOpenRatio: L.hasKype ? 0.22 : 0.10
        }
    );

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const browGeo = makeTaperedTube(
            [[sgn * 0.062 * S, 0.068 * S, 0.06 * S], [sgn * 0.078 * S, 0.062 * S, 0.15 * S], [sgn * 0.060 * S, 0.044 * S, 0.23 * S]],
            [0.012 * S, 0.014 * S, 0.009 * S], 8, 5, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        headPivot.add(makeMesh(`salmon_brow_${side}`, browGeo, matDorsal));
        browGeo.dispose();

        const cheekGeo = makeTaperedTube(
            [[sgn * 0.092 * S, 0.018 * S, 0.03 * S], [sgn * 0.088 * S, -0.025 * S, 0.11 * S], [sgn * 0.066 * S, -0.040 * S, 0.19 * S]],
            [0.012 * S, 0.015 * S, 0.009 * S], 8, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        headPivot.add(makeMesh(`salmon_cheek_${side}`, cheekGeo, matBelly));
        cheekGeo.dispose();
    }

    if (L.hasKype) {
        const upperKypeGeo = makeTaperedTube(
            [[0, 0.012 * S, L.headLen * 0.64], [0, 0.004 * S, L.headLen * 0.80], [0, -0.028 * S, L.headLen * 0.88], [0, -0.044 * S, L.headLen * 0.84]],
            [0.030 * S, 0.024 * S, 0.016 * S, 0.008 * S], 10, 6
        );
        headPivot.add(makeMesh('salmon_kype_upper', upperKypeGeo, matHead));
        upperKypeGeo.dispose();

        const jawHost = face?.jawHost || face?.jawPivot || headPivot;
        const lowerKypeGeo = makeTaperedTube(
            [[0, -0.024 * S, L.headLen * 0.46], [0, -0.028 * S, L.headLen * 0.62], [0, -0.004 * S, L.headLen * 0.68], [0, 0.014 * S, L.headLen * 0.64]],
            [0.024 * S, 0.020 * S, 0.014 * S, 0.008 * S], 10, 6
        );
        jawHost.add(makeMesh('salmon_kype_lower', lowerKypeGeo, matTeeth));
        lowerKypeGeo.dispose();
    }

    buildCreatureFin('salmon_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: 0.14 * S, zEnd: -0.22 * S,
        finSpan: L.finSpan * 0.70, sweepBack: 0.16 * S,
        rayMat: matFinRay, parent: bodyPivot
    });

    buildCreatureFin('salmon_adipose_fin', torsoSpec, matHead, {
        scale: S, placement: 'dorsal',
        zStart: -L.halfL * 0.48, zEnd: -L.halfL * 0.70,
        finSpan: L.finSpan * 0.26, sweepBack: 0.08 * S,
        thickness: 0.020 * S, rayMat: matDorsal, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (112 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-25, 25] }
        }));
        buildCreatureFin(`salmon_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.11 * S, zEnd: -0.11 * S,
            finSpan: L.finSpan * 0.88, sweepBack: 0.18 * S,
            rayMat: matFinRay, parent: finPivot
        });

        const pelvAnchor = torsoSpec.evalSurfaceAt(-0.04 * S, sgn * (142 * Math.PI / 180), -0.018 * S);
        const pelvLen = L.finSpan * 0.46;
        const pelvGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * pelvLen * 0.45, -pelvLen * 0.42, -pelvLen * 0.36], [sgn * pelvLen * 0.72, -pelvLen * 0.68, -pelvLen * 0.76]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.09 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.013 * S, chord: 0.075 * S },
                { t: 1, profile: 'airfoil', thickness: 0.006 * S, chord: 0.032 * S }
            ],
            { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const pelvMesh = makeMesh(`salmon_pelvic_fin_${side}`, pelvGeo, matFin);
        pelvMesh.position.set(pelvAnchor[0], pelvAnchor[1], pelvAnchor[2]);
        bodyPivot.add(pelvMesh);
        pelvGeo.dispose();
    }

    const sAnalF = torsoSpec.evalAtZ(-L.halfL * 0.36);
    const sAnalR = torsoSpec.evalAtZ(-L.halfL * 0.68);
    const analPts = [
        [-L.halfL * 0.36, sAnalF.botY + 0.025 * S],
        [-L.halfL * 0.44, sAnalF.botY - L.finSpan * 0.34],
        [-L.halfL * 0.66, sAnalR.botY - L.finSpan * 0.24],
        [-L.halfL * 0.68, sAnalR.botY + 0.022 * S]
    ];
    const analGeo = makeBeveledExtrude(analPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    bodyPivot.add(makeMesh('salmon_anal_fin', analGeo, matFin));
    analGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'salmon_tail',
        length: L.tailLen, rMid: 0.072 * S, rTip: 0.034 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    buildCreatureFin('salmon_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: L.finSpan * 0.82, sweepBack: 0.24 * S,
        embed: 0.025 * S, rayMat: matFinRay, parent: tailRes.tipBone
    });

    for (const [ti, ySign] of [1, -1].entries()) {
        const lobeGeo = makeTaperedTube(
            [[0, ySign * 0.03 * S, 0.01 * S], [0, ySign * L.finSpan * 0.38, -0.10 * S], [0, ySign * L.finSpan * 0.62, -0.25 * S]],
            [0.014 * S, 0.011 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [0, ySign, 0] }
        );
        tailRes.tipBone.add(makeMesh(`salmon_caudal_lobe_${ti === 0 ? 'top' : 'bot'}`, lobeGeo, matFinRay));
        lobeGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_salmon_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_salmon_tail', type: 'box', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}