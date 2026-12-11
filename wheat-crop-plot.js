// Asset: wheat_crop_plot | Pack: farm | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl-chibi wheat crop plot with furrowed loam, sculpted beaded wheat ears, and optional harvest marker post + lantern.

export const meta = {
    id: 'wheat_crop_plot',
    name: 'Golden Wheat Crop Plot',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tileable_2m_grid', 'growth_stages', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['farm', 'wheat', 'crop', 'agriculture', 'nature', 'field', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_harvest', options: ['golden_harvest', 'spring_sprout', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        growthStage: { type: 'select', group: 'proportion', default: 'ripe', options: ['sprout', 'growing', 'ripe'] },
        cropRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFarmMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Harvest Plot', values: { colorway: 'golden_harvest', accentColor: '', growthStage: 'ripe', cropRows: 4, hasFarmMarker: true, nightMode: false } },
        compact_min: { label: 'Spring Sprout Patch', values: { colorway: 'spring_sprout', accentColor: '', growthStage: 'sprout', cropRows: 3, hasFarmMarker: false, nightMode: false } },
        grand_max: { label: 'Dense Bumper Crop', values: { colorway: 'golden_harvest', accentColor: '', growthStage: 'ripe', cropRows: 5, hasFarmMarker: true, nightMode: false } },
        night_or_state: { label: 'Dusk Lantern Field', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', growthStage: 'growing', cropRows: 4, hasFarmMarker: true, nightMode: true } },
        alt_silhouette: { label: 'Open Autumn Furrows', values: { colorway: 'autumn_amber', accentColor: '#E85D4A', growthStage: 'growing', cropRows: 5, hasFarmMarker: false, nightMode: false } }
    },
    relatedAssets: ['wooden_farm_windmill', 'rustic_timber_barn', 'stylized_scarecrow_prop', 'wooden_water_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_harvest', 'spring_sprout', 'autumn_amber'], 'golden_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const growthStage = pick(options.growthStage, ['sprout', 'growing', 'ripe'], 'ripe');
    const cropRows = clampInt(options.cropRows, 3, 5, 4);
    const hasFarmMarker = options.hasFarmMarker !== undefined ? Boolean(options.hasFarmMarker) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, growthStage, cropRows, hasFarmMarker, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: colorway
    });

    const PALETTES = {
        golden_harvest: {
            soilBase: '#5A3E2B', soilTilled: '#473020', stone: '#7C838C',
            stalk: '#D6AC4F', ear: '#F0C850', leaf: '#9BB04A',
            timber: '#7A5130', timberDark: '#5B3A20', ribbon: '#C93B4B', glow: '#FF9E2C'
        },
        spring_sprout: {
            soilBase: '#533B2A', soilTilled: '#3F2B1D', stone: '#76808A',
            stalk: '#68AC44', ear: '#9AD158', leaf: '#4D963C',
            timber: '#875D3A', timberDark: '#634124', ribbon: '#2F6FD6', glow: '#FFD25A'
        },
        autumn_amber: {
            soilBase: '#583A26', soilTilled: '#442A1B', stone: '#7A7672',
            stalk: '#C48A3B', ear: '#E09B38', leaf: '#B07B38',
            timber: '#6B4324', timberDark: '#4D2F18', ribbon: '#B83A3A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ribbonHex = resolveHex(accentColor, pal.ribbon);

    const stageCfg = growthStage === 'sprout'
        ? { stalkH: 0.34, earLen: 0.14, rEar: 0.026, droop: 0.03, stalksPerClump: 2, earsPerClump: 1 }
        : growthStage === 'growing'
            ? { stalkH: 0.64, earLen: 0.24, rEar: 0.038, droop: 0.08, stalksPerClump: 2, earsPerClump: 2 }
            : { stalkH: 0.92, earLen: 0.32, rEar: 0.048, droop: 0.14, stalksPerClump: 2, earsPerClump: 2 };

    const L = strictLayout({
        tileSize: 2.0,
        soilH: 0.16,
        furrowLen: hasFarmMarker ? 1.48 : 1.66,
        furrowH: 0.11,
        furrowW: cropRows >= 5 ? 0.22 : cropRows === 4 ? 0.27 : 0.34,
        rowSpanZ: hasFarmMarker ? 1.24 : 1.38,
        stalkH: stageCfg.stalkH,
        earLen: stageCfg.earLen,
        rEar: stageCfg.rEar,
        droop: stageCfg.droop,
        stalksPerClump: stageCfg.stalksPerClump,
        earsPerClump: stageCfg.earsPerClump,
        rStalk: 0.015,
        postX: 0.74,
        postZ: 0.70,
        postH: 1.12,
        rPost: 0.052,
        sheafX: -0.72,
        sheafZ: -0.72
    });

    const matSoilBase = makeMat('mat_soil_base', 'stone_mineral', { color: pal.soilBase, roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matSoilTilled = makeMat('mat_soil_tilled', 'stone_mineral', { color: pal.soilTilled, roughness: 0.90, metalness: 0.0, microKind: 'stone', aoBottom: 0.56 });
    const matStone = makeMat('mat_field_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_timber_post', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matStalk = makeMat('mat_wheat_stalk', 'primary_surface', { color: pal.stalk, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.55 });
    const matEar = makeMat('mat_wheat_ear', 'primary_surface', { color: pal.ear, roughness: 0.46, metalness: 0.04, aoBottom: 0.68 });
    const matLeaf = makeMat('mat_wheat_leaf', 'secondary_trim', { color: pal.leaf, roughness: 0.62, metalness: 0.02, aoBottom: 0.54 });
    const matRibbon = makeMat('mat_ribbon_tie', 'cloth_accent', { color: ribbonHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
        const gHex = rHex(applied.accentColor, p.glow);
        const rColor = rHex(applied.accentColor, p.ribbon);
        if (matByName.mat_soil_base) matByName.mat_soil_base.color.set(p.soilBase);
        if (matByName.mat_soil_tilled) matByName.mat_soil_tilled.color.set(p.soilTilled);
        if (matByName.mat_wheat_stalk) matByName.mat_wheat_stalk.color.set(p.stalk);
        if (matByName.mat_wheat_ear) matByName.mat_wheat_ear.color.set(p.ear);
        if (matByName.mat_wheat_leaf) matByName.mat_wheat_leaf.color.set(p.leaf);
        if (matByName.mat_timber_post) matByName.mat_timber_post.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_ribbon_tie) matByName.mat_ribbon_tie.color.set(rColor);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
        }
    });

    const soilBase = markNamedPart(makeMesh(
        'soil_bed_base',
        makeRoundedBox(L.tileSize, L.soilH, L.tileSize, 0.042, 2, 2.45),
        matSoilBase
    ));
    soilBase.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilBase);

    const furrowGeo = makeRoundedBox(L.furrowLen, L.furrowH, L.furrowW, 0.042, 2, 2.35, 0.86);
    const furrowTopY = L.soilH + L.furrowH - 0.026;
    const rowZs = [];
    for (let r = 0; r < cropRows; r++) {
        const t = cropRows === 1 ? 0.5 : r / (cropRows - 1);
        const rz = -L.rowSpanZ * 0.5 + t * L.rowSpanZ;
        rowZs.push(rz);
        const furrow = markNamedPart(makeMesh(`soil_furrow_${r + 1}`, furrowGeo, matSoilTilled));
        furrow.position.set(hasFarmMarker ? -0.06 : 0, L.soilH - 0.026 + L.furrowH * 0.5, rz);
        furrow.rotation.y = (rand() - 0.5) * 0.024;
        animGroup.add(furrow);
    }
    furrowGeo.dispose();

    const earPairs = [
        [0, 0],
        [L.rEar * 0.55, L.earLen * 0.08],
        [L.rEar * 0.96, L.earLen * 0.22],
        [L.rEar * 0.78, L.earLen * 0.34],
        [L.rEar * 1.00, L.earLen * 0.48],
        [L.rEar * 0.76, L.earLen * 0.62],
        [L.rEar * 0.88, L.earLen * 0.76],
        [L.rEar * 0.52, L.earLen * 0.90],
        [0, L.earLen]
    ];
    const earGeo = makeLatheProfile(earPairs, 7, [1.0, 1.0, 0.86]);

    const stalkPtsA = [
        [0, 0, 0],
        [0.012, L.stalkH * 0.36, 0.008],
        [L.droop * 0.42, L.stalkH * 0.72, L.droop * 0.18],
        [L.droop, L.stalkH, L.droop * 0.35]
    ];
    const stalkGeoA = makeTaperedTube(stalkPtsA, [L.rStalk * 1.15, L.rStalk, L.rStalk * 0.82, L.rStalk * 0.64], 6, 5);

    const stalkPtsB = [
        [0, 0, 0],
        [-0.014, L.stalkH * 0.34, -0.01],
        [-L.droop * 0.36, L.stalkH * 0.68, -L.droop * 0.22],
        [-L.droop * 0.86, L.stalkH * 0.92, -L.droop * 0.32]
    ];
    const stalkGeoB = makeTaperedTube(stalkPtsB, [L.rStalk * 1.1, L.rStalk * 0.95, L.rStalk * 0.78, L.rStalk * 0.6], 6, 5);

    const leafLen = Math.min(0.32, L.stalkH * 0.52);
    const leafGeo = makeTaperedTube(
        [[0, 0, 0], [leafLen * 0.38, leafLen * 0.62, 0.012], [leafLen * 0.86, leafLen * 0.48, 0.026], [leafLen, leafLen * 0.16, 0.032]],
        [0.022, 0.026, 0.016, 0.004],
        5, 4,
        { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0] }
    );

    const clumpsPerRow = 4;
    const xSpan = L.furrowLen - 0.22;
    const xBaseOffset = hasFarmMarker ? -0.06 : 0;

    for (let r = 0; r < cropRows; r++) {
        const rz = rowZs[r];
        for (let c = 0; c < clumpsPerRow; c++) {
            const ct = clumpsPerRow === 1 ? 0.5 : c / (clumpsPerRow - 1);
            const cx = xBaseOffset - xSpan * 0.5 + ct * xSpan + (rand() - 0.5) * 0.06;
            const cz = rz + (rand() - 0.5) * 0.04;
            const yaw = rand() * Math.PI * 2;
            const rootY = furrowTopY - 0.032;

            const stalkA = makeMesh(`wheat_stalk_${r + 1}_${c + 1}_a`, stalkGeoA, matStalk);
            stalkA.position.set(cx, rootY, cz);
            stalkA.rotation.set((rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.08);
            animGroup.add(stalkA);

            const tipA = new THREE.Vector3(L.droop * 0.94, L.stalkH - 0.022, L.droop * 0.32).applyEuler(stalkA.rotation);
            const earA = makeMesh(`wheat_ear_${r + 1}_${c + 1}_a`, earGeo, matEar);
            earA.position.set(cx + tipA.x, rootY + tipA.y, cz + tipA.z);
            earA.rotation.set(0.28 + (rand() - 0.5) * 0.12, yaw, -0.34 - L.droop * 1.4);
            animGroup.add(earA);

            if (L.stalksPerClump >= 2) {
                const stalkB = makeMesh(`wheat_stalk_${r + 1}_${c + 1}_b`, stalkGeoB, matStalk);
                stalkB.position.set(cx + Math.cos(yaw) * 0.032, rootY, cz + Math.sin(yaw) * 0.032);
                stalkB.rotation.set((rand() - 0.5) * 0.08, yaw + 1.15, (rand() - 0.5) * 0.08);
                animGroup.add(stalkB);

                if (L.earsPerClump >= 2) {
                    const tipB = new THREE.Vector3(-L.droop * 0.80, L.stalkH * 0.92 - 0.022, -L.droop * 0.30).applyEuler(stalkB.rotation);
                    const earB = makeMesh(`wheat_ear_${r + 1}_${c + 1}_b`, earGeo, matEar);
                    earB.position.set(stalkB.position.x + tipB.x, rootY + tipB.y, stalkB.position.z + tipB.z);
                    earB.rotation.set(-0.24 + (rand() - 0.5) * 0.12, yaw + 1.15, 0.32 + L.droop * 1.25);
                    animGroup.add(earB);
                }
            }

            const leafA = makeMesh(`wheat_leaf_${r + 1}_${c + 1}_a`, leafGeo, matLeaf);
            leafA.position.set(cx, rootY + 0.025, cz);
            leafA.rotation.y = yaw + 0.65;
            animGroup.add(leafA);

            if ((r + c) % 2 === 0) {
                const leafB = makeMesh(`wheat_leaf_${r + 1}_${c + 1}_b`, leafGeo, matLeaf);
                leafB.position.set(cx, rootY + 0.028, cz);
                leafB.rotation.y = yaw + 3.45;
                animGroup.add(leafB);
            }
        }
    }

    const pebbleGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 17 });
    const pebbleSpots = [
        [-0.84, 0.80, 1.05], [-0.74, 0.84, 0.78], [0.82, -0.80, 1.12],
        [0.72, -0.84, 0.74], [-0.85, -0.22, 0.82], [0.84, 0.18, 0.88]
    ];
    for (let i = 0; i < pebbleSpots.length; i++) {
        const [px, pz, ps] = pebbleSpots[i];
        const pebble = makeMesh(`field_stone_${i + 1}`, pebbleGeo, matStone);
        pebble.position.set(px, L.soilH + 0.012 * ps, pz);
        pebble.scale.set(ps, ps, ps);
        pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15, seed: 31 });
    for (const [ti, tx, tz] of [[1, 0.80, -0.52], [2, -0.82, 0.44]]) {
        const tuft = makeMesh(`clover_tuft_${ti}`, tuftGeo, matLeaf);
        tuft.position.set(tx, L.soilH + 0.024, tz);
        tuft.rotation.y = rand() * Math.PI;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    if (hasFarmMarker) {
        const curbLen = 1.72;
        const curbThick = 0.088;
        const curbH = 0.082;
        const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, curbH, curbThick, 0.02, 2, 2.45));
        const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(curbThick, curbH, curbLen - curbThick * 1.4, 0.02, 2, 2.45));
        for (const [ci, cz] of [[1, 0.88], [2, -0.88]]) {
            const curb = makeMesh(`timber_curb_x_${ci}`, curbGeoX, matTimberDark);
            curb.position.set(0, L.soilH + curbH * 0.36, cz);
            animGroup.add(curb);
        }
        for (const [ci, cx] of [[1, 0.88], [2, -0.88]]) {
            const curb = makeMesh(`timber_curb_z_${ci}`, curbGeoZ, matTimberDark);
            curb.position.set(cx, L.soilH + curbH * 0.36, 0);
            animGroup.add(curb);
        }
        curbGeoX.dispose();
        curbGeoZ.dispose();

        const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.19, 0.11, 0.022, 2, 2.5));
        for (const [si, sx, sz] of [[1, -0.88, 0.88], [2, 0.88, -0.88], [3, -0.88, -0.88]]) {
            const stake = makeMesh(`corner_stake_${si}`, stakeGeo, matTimber);
            stake.position.set(sx, L.soilH + 0.072, sz);
            animGroup.add(stake);
        }
        stakeGeo.dispose();

        const postBaseY = L.soilH - 0.03;
        const markerPost = markNamedPart(makeMesh(
            'farm_marker_post',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.postH, L.rPost * 2, 0.022, 2, 2.5, 0.90)),
            matTimber
        ));
        markerPost.position.set(L.postX, postBaseY + L.postH * 0.5, L.postZ);
        animGroup.add(markerPost);

        const postCollar = makeMesh('marker_post_collar', makeRoundedBox(0.15, 0.12, 0.15, 0.025, 2, 2.45), matTimberDark);
        postCollar.position.set(L.postX, L.soilH + 0.04, L.postZ);
        animGroup.add(postCollar);

        const postCap = makeMesh('marker_post_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.055, 0.14, 0.018, 2, 2.5)), matIron);
        postCap.position.set(L.postX, postBaseY + L.postH + 0.022, L.postZ);
        animGroup.add(postCap);

        const armY = postBaseY + L.postH - 0.14;
        const signCenterX = L.postX - 0.25;
        const lanternX = L.postX + 0.16;

        const crossArm = makeMesh('marker_cross_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.068, 0.068, 0.016, 2, 2.5)), matTimber);
        crossArm.position.set(L.postX - 0.06, armY, L.postZ);
        animGroup.add(crossArm);

        makeStrutBetween('marker_arm_brace', [L.postX - 0.02, armY - 0.22, L.postZ], [L.postX - 0.22, armY - 0.01, L.postZ], 0.02, matTimberDark, { parent: animGroup, embed: 0.02 });

        const signBoard = markNamedPart(makeMesh(
            'farm_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.25, 0.044, 0.012, 2, 2.5)),
            matTimber
        ));
        signBoard.position.set(signCenterX, armY - 0.22, L.postZ);
        animGroup.add(signBoard);

        for (const dx of [-0.12, 0.12]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signCenterX + dx, armY - 0.025, L.postZ], [signCenterX + dx, armY - 0.105, L.postZ], 0.009, matIron, { parent: animGroup, embed: 0.015 });
        }

        const plaqueMat = makeCanvasDecal('mat_farm_wheat_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5D3C20';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8BE52';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(22, 22, w - 44, h - 44);
            ctx2d.fillStyle = '#F2C955';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.36, h * 0.44, 34, 62, -0.35, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.50, h * 0.36, 36, 72, 0, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.64, h * 0.44, 34, 62, 0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('WHEAT', w * 0.5, h * 0.78, w * 0.8);
        }, { width: 512, height: 340, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('farm_sign_plaque_front', signBoard, plaqueMat, [0.33, 0.21], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

        const lanternTopY = armY - 0.10;
        const lanternH = 0.18;
        const rLantern = 0.068;
        makeStrutBetween('lantern_hang_chain', [lanternX, armY - 0.025, L.postZ], [lanternX, lanternTopY + 0.01, L.postZ], 0.009, matIron, { parent: animGroup, embed: 0.015 });

        const lanternCap = makeMesh('farm_lantern_cap', makeLatheProfile([[0, 0.055], [0.026, 0.044], [rLantern * 1.18, 0.008], [rLantern * 1.18, 0], [0, 0]], 8), matIron);
        lanternCap.position.set(lanternX, lanternTopY - 0.04, L.postZ);
        animGroup.add(lanternCap);

        const lanternGlass = markNamedPart(makeMesh('farm_lantern_glass', makeRoundedBox(rLantern * 1.48, lanternH * 0.76, rLantern * 1.48, 0.018, 2, 2.5), matLanternGlow, false));
        lanternGlass.position.set(lanternX, lanternTopY - 0.04 - lanternH * 0.42, L.postZ);
        animGroup.add(lanternGlass);

        const lanternBase = makeMesh('farm_lantern_base', makeRoundedBox(rLantern * 1.85, 0.036, rLantern * 1.85, 0.01, 1, 2.5), matIron);
        lanternBase.position.set(lanternX, lanternTopY - 0.04 - lanternH * 0.84, L.postZ);
        animGroup.add(lanternBase);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanternX + sx * rLantern * 0.82, lanternTopY - 0.04, L.postZ + sz * rLantern * 0.82],
                    [lanternX + sx * rLantern * 0.82, lanternTopY - 0.04 - lanternH * 0.84, L.postZ + sz * rLantern * 0.82],
                    0.007, matIron, { parent: animGroup, embed: 0.01 }
                );
            }
        }

        const sheafH = 0.46;
        const sheafGeo = makeLatheProfile([
            [0, 0], [0.13, 0.02], [0.11, 0.14], [0.072, 0.24],
            [0.105, 0.34], [0.125, 0.43], [0.07, sheafH], [0, sheafH]
        ], 10);
        const sheafMesh = markNamedPart(makeMesh('harvest_wheat_sheaf', sheafGeo, matStalk));
        sheafMesh.position.set(L.sheafX, L.soilH - 0.015, L.sheafZ);
        sheafMesh.rotation.set(0.06, 0.42, -0.05);
        animGroup.add(sheafMesh);
        sheafGeo.dispose();

        const sheafBand = makeMesh('sheaf_ribbon_band', makeLatheProfile([[0, 0], [0.084, 0], [0.088, 0.024], [0.084, 0.048], [0, 0.048]], 10), matRibbon);
        sheafBand.position.set(L.sheafX - 0.01, L.soilH + 0.21, L.sheafZ + 0.012);
        sheafBand.rotation.copy(sheafMesh.rotation);
        animGroup.add(sheafBand);

        for (let k = 0; k < 3; k++) {
            const ang = k * (Math.PI * 2 / 3) + 0.4;
            const sEar = makeMesh(`sheaf_top_ear_${k + 1}`, earGeo, matEar);
            sEar.position.set(L.sheafX + Math.cos(ang) * 0.05, L.soilH + sheafH - 0.04, L.sheafZ + Math.sin(ang) * 0.05);
            sEar.rotation.set(Math.sin(ang) * 0.32, ang, -Math.cos(ang) * 0.32);
            animGroup.add(sEar);
        }
    }

    stalkGeoA.dispose();
    stalkGeoB.dispose();
    earGeo.dispose();
    leafGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.soilH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, furrowTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(soilBase, { name: 'col_soil_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_crop_volume', type: 'box', parentNode: animGroup,
        center: [0, L.soilH + L.stalkH * 0.5, 0],
        halfExtents: [0.86, L.stalkH * 0.5, 0.86],
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}