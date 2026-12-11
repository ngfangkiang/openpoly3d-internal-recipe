// Asset: luxury_gold_chain | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted Cuban-link gold chain necklace with articulated medallion pendant on a tiered velvet jewelry bust showcase.

export const meta = {
    id: 'luxury_gold_chain',
    name: 'Luxury Cuban-Link Gold Chain',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display'],
    sceneTags: ['jewelry', 'gold_chain', 'necklace', 'luxury', 'ecommerce', 'royal_curator_gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_24k', options: ['royal_24k', 'rose_velvet', 'platinum_ice'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chainThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        linkCount: { type: 'number', group: 'structure', default: 18, min: 14, max: 22, step: 2 },
        hasMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '24K Royal Cuban', values: { colorway: 'royal_24k', accentColor: '', chainThickness: 1.0, linkCount: 18, hasMedallion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Rose Chain', values: { colorway: 'rose_velvet', accentColor: '', chainThickness: 0.8, linkCount: 14, hasMedallion: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Heavyweight', values: { colorway: 'royal_24k', accentColor: '#FF9E2C', chainThickness: 1.3, linkCount: 22, hasMedallion: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ice Showcase', values: { colorway: 'platinum_ice', accentColor: '#00E5FF', chainThickness: 1.1, linkCount: 18, hasMedallion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Curb Collar', values: { colorway: 'rose_velvet', accentColor: '#FF3B6B', chainThickness: 1.2, linkCount: 20, hasMedallion: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_signet_ring', 'velvet_watch_box', 'luxury_chronograph_watch', 'diamond_display_vitrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeRecessedPanel,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_24k', 'rose_velvet', 'platinum_ice'], 'royal_24k');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chainThickness = clamp(options.chainThickness, 0.8, 1.3, 1.0);
    const linkCount = clampInt(options.linkCount, 14, 22, 18);
    const hasMedallion = options.hasMedallion !== undefined ? Boolean(options.hasMedallion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chainThickness, linkCount, hasMedallion, nightMode, scale: S });

    const PALETTES = {
        royal_24k: { gold: '#E6B44C', trim: '#B5832B', velvet: '#1F2430', plinth: '#242830', gem: '#FF9E2C', title: '24K CUBAN LINK' },
        rose_velvet: { gold: '#E09A82', trim: '#B36C56', velvet: '#3A1A26', plinth: '#2A2024', gem: '#FF3B6B', title: '18K ROSE CURB' },
        platinum_ice: { gold: '#D4DEE8', trim: '#8B9AA8', velvet: '#182232', plinth: '#1E242E', gem: '#00E5FF', title: '950 PLATINUM' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_24k;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.024 * S,
        plinthW: 0.68 * S,
        plinthH: 0.12 * S,
        plinthD: 0.54 * S,
        trimH: 0.026 * S,
        deckH: 0.044 * S,
        stemH: 0.16 * S,
        bustH: 0.64 * S,
        linkW: 0.056 * S * chainThickness,
        linkThick: 0.022 * S * chainThickness,
        rWire: 0.014 * S * chainThickness,
        medallionR: 0.095 * S * Math.min(1.15, 0.85 + 0.2 * chainThickness)
    });

    const plinthBotY = L.footH;
    const plinthTopY = plinthBotY + L.plinthH;
    const trimTopY = plinthTopY + L.trimH;
    const deckTopY = trimTopY + L.deckH;
    const bustBotY = deckTopY + L.stemH - 0.02 * S;
    const bustTopY = bustBotY + L.bustH;

    const matGold = makeMat('mat_chain_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35, microKind: 'metal'
    });
    const matTrim = makeMat('mat_chain_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matVelvet = makeMat('mat_bust_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth, roughness: 0.78, metalness: 0.05, microKind: 'stone'
    });
    const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
        color: '#16191F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGem = makeMat('mat_pendant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.08, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_pave_crystal', 'glass_clear', {
        color: '#EEF6FF', roughness: 0.10, metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_24k;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chain_gold) matByName.mat_chain_gold.color.set(p.gold);
        if (matByName.mat_chain_trim) matByName.mat_chain_trim.color.set(p.trim);
        if (matByName.mat_bust_velvet) matByName.mat_bust_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_pendant_gem) {
            matByName.mat_pendant_gem.color.set(g);
            setDayEmissive(matByName.mat_pendant_gem, g, 0.28);
            setNightEmissive(matByName.mat_pendant_gem, g, 1.45);
        }
    });

    const footGeo = makeRoundedBox(0.10 * S, L.footH, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6),
        matPlinth
    ));
    plinthBase.position.set(0, plinthBotY + L.plinthH * 0.5, 0);

    const plinthTrim = makeMesh(
        'showcase_plinth_trim',
        makeRoundedBox(L.plinthW - 0.036 * S, L.trimH + 0.012 * S, L.plinthD - 0.036 * S, 0.012 * S, 2, 2.5),
        matTrim
    );
    plinthTrim.position.set(0, plinthTopY + L.trimH * 0.5 - 0.004 * S, 0);

    const plinthDeck = markNamedPart(makeMesh(
        'showcase_plinth_deck',
        makeRoundedBox(L.plinthW - 0.072 * S, L.deckH + 0.010 * S, L.plinthD - 0.072 * S, 0.018 * S, 3, 2.6),
        matVelvet
    ));
    plinthDeck.position.set(0, trimTopY + L.deckH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthBase, plinthTrim, plinthDeck);

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matTrim
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_chain_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12151C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = gemHex;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('999.9 FINE · CURATOR EDITION', w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearSerialPlate = makeMesh(
        'plinth_rear_serial_plate',
        makeRoundedBox(0.18 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.4),
        matTrim
    );
    mountOnBounds(rearSerialPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.088 * S, 0.025 * S],
        [0.052 * S, 0.048 * S],
        [0.044 * S, L.stemH * 0.55],
        [0.062 * S, L.stemH - 0.02 * S],
        [0.075 * S, L.stemH],
        [0, L.stemH]
    ], 20, null, 38);
    const stemMesh = markNamedPart(makeMesh('bust_pedestal_stem', stemGeo, matGold));
    stemMesh.position.set(0, deckTopY - 0.012 * S, -0.02 * S);
    animGroup.add(stemMesh);

    const evalBustSlice = (vRaw) => {
        const v = clamp(vRaw, 0, 1, 0);
        const shoulderBell = Math.exp(-Math.pow((v - 0.28) / 0.28, 2));
        const neckEase = v * v * (3 - 2 * v);
        const rx = (0.112 + 0.148 * shoulderBell + 0.025 * (1 - neckEase)) * S;
        const rz = (0.104 + 0.036 * shoulderBell + 0.012 * (1 - neckEase)) * S;
        const cz = (0.046 * (1 - neckEase) - 0.018 * neckEase) * S;
        return { rx, rz, cz, y: bustBotY + v * L.bustH };
    };

    const bustStations = [];
    const bustPath = [];
    const bustSamples = 12;
    for (let i = 0; i <= bustSamples; i++) {
        const v = i / bustSamples;
        const sl = evalBustSlice(v);
        bustPath.push([0, sl.y, sl.cz]);
        bustStations.push({ t: v, profile: 'circle', scaleX: sl.rx, scaleY: sl.rz });
    }
    const bustGeo = makeLoftSurface(bustPath, bustStations, {
        tubularSeg: 20, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bustMesh = markNamedPart(makeMesh('velvet_jewelry_bust', bustGeo, matVelvet));
    animGroup.add(bustMesh);

    const neckCapSlice = evalBustSlice(1.0);
    const neckCollarCap = makeMesh(
        'bust_neck_gold_cap',
        makeLatheProfile([
            [0, 0],
            [neckCapSlice.rx * 0.92, 0],
            [neckCapSlice.rx * 0.96, 0.018 * S],
            [neckCapSlice.rx * 0.72, 0.028 * S],
            [0, 0.030 * S]
        ], 20, [1, 1, neckCapSlice.rz / neckCapSlice.rx], 35),
        matTrim
    );
    neckCollarCap.position.set(0, bustTopY - 0.008 * S, neckCapSlice.cz);
    animGroup.add(neckCollarCap);

    const bustRearPanel = makeMesh(
        'bust_rear_seam_panel',
        makeRecessedPanel(0.14 * S, 0.24 * S, 0.034 * S, 0.020 * S, 0.014 * S, 0.006 * S),
        matTrim
    );
    bustRearPanel.rotation.y = Math.PI;
    bustRearPanel.position.set(0, bustBotY + L.bustH * 0.34, evalBustSlice(0.34).cz - evalBustSlice(0.34).rz + 0.006 * S);
    animGroup.add(bustRearPanel);

    const rearEaselStrut = makeStrutBetween(
        'bust_rear_easel_strut',
        [0, bustBotY + L.bustH * 0.32, evalBustSlice(0.32).cz - evalBustSlice(0.32).rz + 0.012 * S],
        [0, deckTopY - 0.004 * S, -L.plinthD * 0.34],
        [0.016 * S, 0.020 * S],
        matTrim,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(rearEaselStrut);

    const evalChainState = (theta) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const v = 0.56 - 0.30 * c + 0.06 * (1 - c * c);
        const sl = evalBustSlice(v);
        const pos = new THREE.Vector3(
            sl.rx * s,
            sl.y,
            sl.cz + sl.rz * c
        );
        const nOut = new THREE.Vector3(s / Math.max(1e-4, sl.rx), 0.16 * c, c / Math.max(1e-4, sl.rz)).normalize();
        return { pos, nOut, v };
    };

    const curveSamples = 144;
    const rawPts = [];
    const rawNorms = [];
    const cumLen = [0];
    for (let i = 0; i <= curveSamples; i++) {
        const th = (i / curveSamples) * Math.PI * 2;
        const st = evalChainState(th);
        rawPts.push(st.pos);
        rawNorms.push(st.nOut);
        if (i > 0) cumLen.push(cumLen[i - 1] + st.pos.distanceTo(rawPts[i - 1]));
    }
    const totalArcLen = cumLen[curveSamples];

    const sampleAtArc = (sTarget) => {
        const sMod = ((sTarget % totalArcLen) + totalArcLen) % totalArcLen;
        let idx = 0;
        while (idx < curveSamples - 1 && cumLen[idx + 1] < sMod) idx++;
        const segLen = Math.max(1e-6, cumLen[idx + 1] - cumLen[idx]);
        const frac = (sMod - cumLen[idx]) / segLen;
        const p = rawPts[idx].clone().lerp(rawPts[idx + 1], frac);
        const n = rawNorms[idx].clone().lerp(rawNorms[idx + 1], frac).normalize();
        const prevIdx = (idx - 1 + curveSamples) % curveSamples;
        const nextIdx = (idx + 1) % curveSamples;
        const t = rawPts[nextIdx].clone().sub(rawPts[prevIdx]).normalize();
        return { p, n, t };
    };

    const linkLen = (totalArcLen / linkCount) * 1.42;
    const halfOutL = linkLen * 0.5;
    const halfOutW = L.linkW * 0.5;
    const halfInL = Math.max(0.008 * S, halfOutL - L.rWire);
    const halfInW = Math.max(0.006 * S, halfOutW - L.rWire);

    const makeOvalPts = (rx, ry, segs, cw) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * rx;
            const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * ry;
            pts.push([px, py]);
        }
        return pts;
    };

    const linkGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            makeOvalPts(halfOutL, halfOutW, 12, false),
            L.linkThick,
            L.linkThick * 0.24,
            {
                axis: 'z',
                bevelSegments: 2,
                cornerRadius: 0,
                holes: [makeOvalPts(halfInL, halfInW, 10, true)]
            }
        ),
        0.24,
        0.25
    );

    const claspIdx = Math.round(linkCount * 0.5);
    const basisMat = new THREE.Matrix4();
    const twistQuat = new THREE.Quaternion();
    const xAxis = new THREE.Vector3(1, 0, 0);

    for (let i = 0; i < linkCount; i++) {
        const sPos = (i / linkCount) * totalArcLen;
        const { p, n, t } = sampleAtArc(sPos);
        const b = new THREE.Vector3().crossVectors(n, t).normalize();
        const nOrtho = new THREE.Vector3().crossVectors(t, b).normalize();

        if (i === claspIdx) {
            const claspGroup = markNamedPart(new THREE.Group());
            claspGroup.name = 'chain_box_clasp';
            claspGroup.position.copy(p).addScaledVector(nOrtho, L.linkThick * 0.36);
            basisMat.makeBasis(t, b, nOrtho);
            claspGroup.quaternion.setFromRotationMatrix(basisMat);

            const claspBody = makeMesh(
                'clasp_box_body',
                bakeConvexEdgeHighlight(makeRoundedBox(linkLen * 0.92, L.linkW * 1.12, L.linkThick * 1.38, 0.006 * S, 2, 2.5), 0.22, 0.25),
                matGold
            );
            const claspGroove = makeMesh(
                'clasp_center_seam',
                makeRoundedBox(0.008 * S, L.linkW * 1.16, L.linkThick * 1.44, 0.002 * S, 1, 2.2),
                matTrim
            );
            claspGroup.add(claspBody, claspGroove);

            for (const sy of [-1, 1]) {
                const latch = makeMesh(
                    `clasp_safety_latch_${sy > 0 ? 'top' : 'bot'}`,
                    makeRoundedBox(linkLen * 0.42, 0.011 * S, L.linkThick * 0.72, 0.003 * S, 2, 2.3),
                    matTrim
                );
                latch.position.set(0, sy * (L.linkW * 0.60), L.linkThick * 0.14);
                claspGroup.add(latch);
            }
            animGroup.add(claspGroup);
            continue;
        }

        const linkMesh = makeMesh(`cuban_link_${String(i + 1).padStart(2, '0')}`, linkGeo, matGold);
        const surfaceLift = L.linkThick * (i % 2 === 0 ? 0.36 : 0.42);
        linkMesh.position.copy(p).addScaledVector(nOrtho, surfaceLift);
        basisMat.makeBasis(t, b, nOrtho);
        linkMesh.quaternion.setFromRotationMatrix(basisMat);
        twistQuat.setFromAxisAngle(xAxis, (i % 2 === 0 ? 1 : -1) * 0.42);
        linkMesh.quaternion.multiply(twistQuat);
        animGroup.add(linkMesh);
    }
    linkGeo.dispose();

    if (hasMedallion) {
        const frontAnchor = sampleAtArc(0);
        const bailPos = frontAnchor.p.clone().addScaledVector(frontAnchor.n, L.linkThick * 0.56);
        const bailMesh = markNamedPart(makeMesh(
            'pendant_bail_loop',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.032 * S, 0.009 * S, 2, 2.5), 0.22, 0.25),
            matGold
        ));
        bailMesh.position.set(bailPos.x, bailPos.y - 0.014 * S, bailPos.z + 0.008 * S);
        animGroup.add(bailMesh);

        const pendantPivot = markNamedPart(mountPivotAtLocal(
            'pendant_sway_pivot',
            animGroup,
            [bailPos.x, bailPos.y - 0.036 * S, bailPos.z + 0.014 * S],
            {
                role: 'pendant_swing',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-12, 24], z: [-18, 18] },
                idleMotion: { swayAmpDeg: 3.0, swayHz: 0.65 }
            }
        ));

        const medCenterY = -(L.medallionR + 0.012 * S);
        const octPts = [];
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(ang) * L.medallionR, Math.sin(ang) * L.medallionR]);
        }
        const medBody = markNamedPart(makeMesh(
            'pendant_medallion_frame',
            bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.028 * S, 0.007 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S }), 0.26, 0.25),
            matGold
        ));
        medBody.position.set(0, medCenterY, 0);

        const medRecess = makeMesh(
            'pendant_medallion_recess',
            makeRecessedPanel(L.medallionR * 1.24, L.medallionR * 1.24, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S),
            matTrim
        );
        medRecess.position.set(0, medCenterY, 0.012 * S);

        const medBackCrest = makeMesh(
            'pendant_medallion_back_crest',
            makeRoundedBox(L.medallionR * 1.08, L.medallionR * 1.08, 0.012 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        medBackCrest.position.set(0, medCenterY, -0.014 * S);
        pendantPivot.add(medBody, medRecess, medBackCrest);

        const rStud = 0.0085 * S;
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rStud, 0)), 0.25, 0.2);
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const stud = makeMesh(`pendant_pave_stud_${k + 1}`, studGeo, matCrystal);
            stud.position.set(
                Math.cos(ang) * L.medallionR * 0.78,
                medCenterY + Math.sin(ang) * L.medallionR * 0.78,
                0.019 * S
            );
            pendantPivot.add(stud);
        }
        studGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal(
            'core_pivot',
            pendantPivot,
            [0, medCenterY, 0.022 * S],
            {
                role: 'energy_core',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
            }
        ));
        const rGem = L.medallionR * 0.42;
        const gemMesh = makeMesh(
            'pendant_center_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)), 0.28, 0.22),
            matGem,
            false
        );
        gemMesh.scale.set(1, 1, 0.62);
        corePivot.add(gemMesh);
    }

    addSocket('label_anchor', animGroup, [0, bustTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_gold_chain_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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