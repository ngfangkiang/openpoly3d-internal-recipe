// Asset: modular_snow_path_straight | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m x 2.0m locked modular snow path straight tile with sculpted snowbanks, stepping flagstones, and Nordic trail marker.
export const meta = {
    id: 'modular_snow_path_straight',
    name: 'Modular Snow Path Straight',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'walkable_path', 'tiling_surface'],
    sceneTags: ['modular', 'terrain', 'snow', 'path', 'straight', 'winter', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 40, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_snow', options: ['alpine_snow', 'glacier_frost', 'nordic_thaw'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.10 },
        snowBankHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        stoneCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasTrailMarkers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Lantern Path', values: { colorway: 'alpine_snow', accentColor: '', pathWidth: 0.92, snowBankHeight: 0.14, stoneCount: 6, hasTrailMarkers: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare Trail', values: { colorway: 'alpine_snow', accentColor: '', pathWidth: 0.72, snowBankHeight: 0.08, stoneCount: 4, hasTrailMarkers: false, nightMode: false } },
        grand_max: { label: 'Deep Glacier Causeway', values: { colorway: 'glacier_frost', accentColor: '', pathWidth: 1.12, snowBankHeight: 0.22, stoneCount: 8, hasTrailMarkers: true, nightMode: false } },
        night_or_state: { label: 'Winter Night Lantern', values: { colorway: 'glacier_frost', accentColor: '#FF9E2C', pathWidth: 0.92, snowBankHeight: 0.16, stoneCount: 6, hasTrailMarkers: true, nightMode: true } },
        alt_silhouette: { label: 'Nordic Thaw Trail', values: { colorway: 'nordic_thaw', accentColor: '#00E5FF', pathWidth: 1.02, snowBankHeight: 0.12, stoneCount: 6, hasTrailMarkers: false, nightMode: false } }
    },
    relatedAssets: ['modular_snow_path_corner', 'modular_snow_path_tjunction', 'modular_snow_plain_tile', 'modular_snow_bridge_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeSmoothBlob, makeLatheProfile, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_snow', 'glacier_frost', 'nordic_thaw'], 'alpine_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.72, 1.12, 0.92);
    const snowBankHeight = clamp(options.snowBankHeight, 0.08, 0.22, 0.14);
    const stoneCount = clampInt(options.stoneCount, 4, 8, 6);
    const hasTrailMarkers = options.hasTrailMarkers !== undefined ? Boolean(options.hasTrailMarkers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, snowBankHeight, stoneCount, hasTrailMarkers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_snow: {
            earth: '#5B534C', snow: '#EEF5FB', path: '#D4E1EC', stone: '#7C8794',
            ice: '#9FD8F2', timber: '#7C5332', iron: '#363E48', pine: '#2E6F40', glow: '#FF9E2C'
        },
        glacier_frost: {
            earth: '#434E5E', snow: '#E4F1FA', path: '#C2D9EB', stone: '#68798E',
            ice: '#76C9EE', timber: '#5C4334', iron: '#2F3946', pine: '#265B46', glow: '#00E5FF'
        },
        nordic_thaw: {
            earth: '#5E4D3E', snow: '#F2F5F7', path: '#A99C8E', stone: '#7E7D78',
            ice: '#A8D2E0', timber: '#8A5D38', iron: '#3A3E42', pine: '#3B7844', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_snow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        baseH: 0.18,
        pathW: pathWidth,
        pathH: 0.04,
        pathTopY: 0.22,
        bankH: snowBankHeight,
        bankW: (2.0 - pathWidth) * 0.5,
        bankTopY: 0.18 + snowBankHeight,
        stoneCount,
        hasTrailMarkers,
        smooth: roleProfile.smoothness || 2.45
    });

    const matEarth = makeMat('mat_snow_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.baseH] });
    const matSnow = makeMat('mat_snow_bank', 'primary_surface', { color: pal.snow, roughness: 0.78, metalness: 0.02, aoMode: 'cool' });
    const matPath = makeMat('mat_snow_path', 'secondary_trim', { color: pal.path, roughness: 0.84, metalness: 0.03, aoMode: 'cool' });
    const matStone = makeMat('mat_snow_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.04 });
    const matIce = makeMat('mat_snow_ice', 'secondary_trim', { color: pal.ice, roughness: 0.16, metalness: 0.14, clearcoat: 0.45, clearcoatRoughness: 0.12 });
    const matTimber = makeMat('mat_snow_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matIron = makeMat('mat_snow_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matPine = makeMat('mat_snow_pine', 'primary_surface', { color: pal.pine, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_snow_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_earth) matByName.mat_snow_earth.color.set(p.earth);
        if (matByName.mat_snow_bank) matByName.mat_snow_bank.color.set(p.snow);
        if (matByName.mat_snow_path) matByName.mat_snow_path.color.set(p.path);
        if (matByName.mat_snow_stone) matByName.mat_snow_stone.color.set(p.stone);
        if (matByName.mat_snow_ice) matByName.mat_snow_ice.color.set(p.ice);
        if (matByName.mat_snow_timber) matByName.mat_snow_timber.color.set(p.timber);
        if (matByName.mat_snow_pine) matByName.mat_snow_pine.color.set(p.pine);
        if (matByName.mat_snow_lantern_glow) {
            matByName.mat_snow_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_snow_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_snow_lantern_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'terrain_base_slab',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matEarth
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pathBed = markNamedPart(makeMesh(
        'snow_path_bed',
        makeRoundedBox(L.pathW, L.pathH, L.tileSize, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matPath
    ));
    pathBed.position.set(0, L.baseH + L.pathH * 0.5, 0);
    animGroup.add(pathBed);

    const bankGeo = makeRoundedBox(L.bankW, L.bankH, L.tileSize, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bank = markNamedPart(makeMesh(`snow_bank_${tag}`, bankGeo, matSnow));
        bank.position.set(sgn * (L.pathW * 0.5 + L.bankW * 0.5), L.baseH + L.bankH * 0.5, 0);
        animGroup.add(bank);
    }
    bankGeo.dispose();

    const bankCenterX = L.pathW * 0.5 + L.bankW * 0.48;
    const maxDriftRx = Math.max(0.14, Math.min(0.24, (0.91 - bankCenterX) + L.bankW * 0.25));
    const driftSpecs = [
        [1, bankCenterX - 0.04, -0.54, 1.05, 0.55, 1.35],
        [2, bankCenterX - 0.02, 0.44, 0.95, 0.50, 1.25],
        [3, -(bankCenterX - 0.03), -0.46, 0.98, 0.52, 1.30],
        [4, -(bankCenterX - 0.05), 0.48, 1.02, 0.48, 1.22]
    ];
    for (const [idx, dx, dz, sx, sy, sz] of driftSpecs) {
        const clampedX = clamp(dx, -0.90 + maxDriftRx, 0.90 - maxDriftRx, dx);
        const driftGeo = makeSmoothBlob(maxDriftRx * 0.85, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: idx * 17 });
        const drift = makeMesh(`snow_drift_${idx}`, driftGeo, matSnow);
        drift.position.set(clampedX, L.bankTopY - 0.012, dz);
        animGroup.add(drift);
    }

    const stepSpan = 1.66;
    const stepZ0 = -stepSpan * 0.5;
    const stepDz = stepSpan / Math.max(1, L.stoneCount - 1);
    for (let i = 0; i < L.stoneCount; i++) {
        const sideSgn = i % 2 === 0 ? 1 : -1;
        const sw = Math.min(L.pathW * 0.46, 0.34 + (rand() - 0.5) * 0.07);
        const sd = Math.min(0.26, (stepSpan / L.stoneCount) * 0.72 + (rand() - 0.5) * 0.03);
        const sh = 0.042 + rand() * 0.010;
        const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.014, 2, 2.5));
        const stone = makeMesh(`path_flagstone_${i + 1}`, stoneGeo, matStone);
        const offsetMaxX = Math.max(0.04, L.pathW * 0.5 - sw * 0.5 - 0.06);
        stone.position.set(sideSgn * Math.min(0.14, offsetMaxX), L.pathTopY + sh * 0.5 - 0.018, stepZ0 + i * stepDz);
        stone.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(stone);
    }

    const curbEdgeX = L.pathW * 0.5 + 0.06;
    const borderSpecs = [
        [1, curbEdgeX, -0.68, 0.11],
        [2, curbEdgeX + 0.03, 0.22, 0.095],
        [3, -(curbEdgeX + 0.02), -0.18, 0.105],
        [4, -curbEdgeX, 0.66, 0.09]
    ];
    for (const [bi, bx, bz, rStone] of borderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: bi * 31 })));
        const bMesh = makeMesh(`border_stone_${bi}`, bGeo, matStone);
        bMesh.position.set(clamp(bx, -0.84, 0.84, bx), L.bankTopY + rStone * 0.24 - 0.018, bz);
        bMesh.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bMesh);
    }

    for (const [ii, ix, iz, iw, id] of [
        [1, L.pathW * 0.26, -0.22, 0.18, 0.28],
        [2, -L.pathW * 0.24, 0.34, 0.16, 0.24]
    ]) {
        const iceGeo = makeRoundedBox(iw, 0.024, id, 0.009, 1, 2.6);
        const icePatch = makeMesh(`ice_crust_patch_${ii}`, iceGeo, matIce);
        icePatch.position.set(ix, L.pathTopY + 0.002, iz);
        icePatch.rotation.y = (ii === 1 ? 0.22 : -0.18);
        animGroup.add(icePatch);
    }

    const pebbleGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
    for (const [pi, px, pz] of [[1, curbEdgeX + 0.09, 0.62], [2, -(curbEdgeX + 0.08), -0.64]]) {
        const peb = makeMesh(`frost_crystal_${pi}`, pebbleGeo, matIce);
        peb.position.set(clamp(px, -0.86, 0.86, px), L.bankTopY + 0.022, pz);
        peb.rotation.set(0.18, pi * 0.9, -0.14);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (L.hasTrailMarkers) {
        const postX = clamp(L.pathW * 0.5 + L.bankW * 0.52, 0.58, 0.82, 0.74);
        const postZ = -0.32;
        const postH = 0.86;
        const post = markNamedPart(makeMesh('trail_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11, postH, 0.11, 0.018, 2, 2.5)), matTimber));
        post.position.set(postX, L.bankTopY + postH * 0.5 - 0.04, postZ);
        animGroup.add(post);

        const postSnowCap = makeMesh('trail_post_snow_cap', makeSmoothBlob(0.072, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 7 }), matSnow);
        postSnowCap.position.set(postX, L.bankTopY + postH - 0.025, postZ);
        animGroup.add(postSnowCap);

        const armY = L.bankTopY + postH - 0.14;
        const lanternX = postX - 0.22;
        makeStrutBetween('lantern_bracket_arm', [postX, armY, postZ], [lanternX - 0.02, armY, postZ], 0.018, matIron, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('lantern_bracket_brace', [postX - 0.03, armY - 0.16, postZ], [postX - 0.14, armY, postZ], 0.014, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_chain', [lanternX, armY, postZ], [lanternX, armY - 0.11, postZ], 0.010, matIron, { parent: animGroup, embed: 0.015 });

        const capGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.055, 0.045], [0.022, 0.07], [0, 0.075]], 10);
        const lanternCap = markNamedPart(makeMesh('trail_lantern_cap', capGeo, matIron));
        lanternCap.position.set(lanternX, armY - 0.145, postZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const lanternCore = markNamedPart(makeMesh('trail_lantern_glass', makeRoundedBox(0.092, 0.118, 0.092, 0.018, 2, 2.6), matGlow, false));
        lanternCore.position.set(lanternX, armY - 0.20, postZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('trail_lantern_base', makeRoundedBox(0.112, 0.032, 0.112, 0.010, 1, 2.6), matIron);
        lanternBase.position.set(lanternX, armY - 0.268, postZ);
        animGroup.add(lanternBase);

        const plaqueBoard = markNamedPart(makeMesh('trail_rune_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.18, 0.034, 0.008, 1, 2.6)), matTimber));
        plaqueBoard.position.set(postX, L.bankTopY + 0.44, postZ + 0.062);
        animGroup.add(plaqueBoard);

        const runeDecalMat = makeCanvasDecal('mat_trail_rune_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4A311D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCEBF7';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(26, 26, w - 52, h - 52);
            ctx2d.strokeStyle = '#9FD8F2';
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.5, h * 0.68);
            ctx2d.moveTo(w * 0.30, h * 0.40);
            ctx2d.lineTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.70, h * 0.40);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('NORTH', w * 0.5, h * 0.86, w * 0.78);
        }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });
        mountSurfaceDecal('trail_rune_face', plaqueBoard, runeDecalMat, [0.135, 0.155], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        const bollardX = -postX;
        const bollardZ = 0.44;
        const bollard = markNamedPart(makeMesh('trail_bollard', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.42, 0.11, 0.022, 2, 2.5)), matTimber));
        bollard.position.set(bollardX, L.bankTopY + 0.18, bollardZ);
        bollard.rotation.z = 0.05;
        animGroup.add(bollard);

        const ropeGeo = new THREE.TorusGeometry(0.068, 0.015, 6, 10);
        const ropeRing = makeMesh('trail_bollard_ring', ropeGeo, matIron);
        ropeRing.position.set(bollardX - 0.004, L.bankTopY + 0.27, bollardZ);
        ropeRing.rotation.x = Math.PI * 0.5;
        animGroup.add(ropeRing);
        ropeGeo.dispose();

        const pineX = clamp(-(L.pathW * 0.5 + L.bankW * 0.56), -0.82, -0.62, -0.76);
        const pineZ = -0.46;
        const trunk = makeMesh('snow_sapling_trunk', makeRoundedBox(0.065, 0.20, 0.065, 0.014, 1, 2.4), matTimber);
        trunk.position.set(pineX, L.bankTopY + 0.08, pineZ);
        animGroup.add(trunk);

        const pineLow = markNamedPart(makeMesh('snow_sapling_tier_low', makeSmoothBlob(0.15, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 11 }), matPine));
        pineLow.position.set(pineX, L.bankTopY + 0.24, pineZ);
        const pineTop = makeMesh('snow_sapling_tier_top', makeSmoothBlob(0.105, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 19 }), matPine);
        pineTop.position.set(pineX, L.bankTopY + 0.39, pineZ);
        const pineSnow = makeMesh('snow_sapling_crown_snow', makeSmoothBlob(0.088, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.12, scaleY: 0.52, scaleZ: 1.12, seed: 23 }), matSnow);
        pineSnow.position.set(pineX, L.bankTopY + 0.46, pineZ);
        animGroup.add(pineLow, pineTop, pineSnow);
    }

    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfTile], [0, Math.PI, 0], { accepts: ['terrain_path'] });
    addSocket('exit_port', animGroup, [0, L.pathTopY, L.halfTile], [0, 0, 0], { accepts: ['terrain_path'] });
    addSocket('snap_left', animGroup, [-L.halfTile, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [L.halfTile, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addAutoCollider([baseSlab, pathBed], { name: 'col_snow_path_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}