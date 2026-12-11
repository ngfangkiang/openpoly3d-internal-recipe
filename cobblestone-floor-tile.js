// Asset: cobblestone_floor_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cobblestone_floor_tile',
    name: 'Cobblestone Floor Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_ground'],
    sceneTags: ['dungeon', 'cobblestone', 'floor', 'tile', 'modular', 'medieval', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'courtyard_granite', 'mossy_flagstone', 'sunlit_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        cobbleRelief: { type: 'number', group: 'proportion', default: 0.024, min: 0.012, max: 0.036, step: 0.006 },
        hasDrainGrate: { type: 'boolean', group: 'structure', default: true },
        hasMossTufts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Drain Tile', values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.24, cobbleRelief: 0.024, hasDrainGrate: true, hasMossTufts: true, nightMode: false } },
        compact_min: { label: 'Clean Courtyard Slab', values: { colorway: 'courtyard_granite', accentColor: '', slabThickness: 0.18, cobbleRelief: 0.012, hasDrainGrate: false, hasMossTufts: false, nightMode: false } },
        grand_max: { label: 'Deep Sandstone Drain', values: { colorway: 'sunlit_sandstone', accentColor: '', slabThickness: 0.32, cobbleRelief: 0.036, hasDrainGrate: true, hasMossTufts: true, nightMode: false } },
        night_or_state: { label: 'Arcane Night Crypt', values: { colorway: 'crypt_slate', accentColor: '#00E5FF', slabThickness: 0.24, cobbleRelief: 0.024, hasDrainGrate: true, hasMossTufts: false, nightMode: true } },
        alt_silhouette: { label: 'Overgrown Flagstone', values: { colorway: 'mossy_flagstone', accentColor: '#56A846', slabThickness: 0.28, cobbleRelief: 0.030, hasDrainGrate: false, hasMossTufts: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_stone_pillar', 'wrought_iron_brazier', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'courtyard_granite', 'mossy_flagstone', 'sunlit_sandstone'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.32, 0.24);
    const cobbleRelief = clamp(options.cobbleRelief, 0.012, 0.036, 0.024);
    const hasDrainGrate = options.hasDrainGrate !== undefined ? Boolean(options.hasDrainGrate) : true;
    const hasMossTufts = options.hasMossTufts !== undefined ? Boolean(options.hasMossTufts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, cobbleRelief, hasDrainGrate, hasMossTufts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: {
            mortar: '#444B56', stoneMain: '#717A87', stoneLight: '#87919E', stoneDark: '#58606D',
            curb: '#4E5562', iron: '#343B45', brass: '#C99B49', moss: '#4C8B45', water: '#1E3442', glow: '#00E5FF'
        },
        courtyard_granite: {
            mortar: '#555A60', stoneMain: '#8A8F96', stoneLight: '#A2A7AE', stoneDark: '#6E737A',
            curb: '#5C6168', iron: '#3B4048', brass: '#D4A24C', moss: '#56A846', water: '#243C4A', glow: '#FF9E2C'
        },
        mossy_flagstone: {
            mortar: '#3E4942', stoneMain: '#637168', stoneLight: '#7A897E', stoneDark: '#4B5750',
            curb: '#434E47', iron: '#2F363B', brass: '#B98E44', moss: '#4E9A44', water: '#1E3834', glow: '#56E39F'
        },
        sunlit_sandstone: {
            mortar: '#7B664C', stoneMain: '#C2A67D', stoneLight: '#D5BD97', stoneDark: '#A58962',
            curb: '#8E7554', iron: '#423D3A', brass: '#D9A74A', moss: '#6B9446', water: '#294B54', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const mortarTopY = -(cobbleRelief * 0.65 + 0.008);
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabThickness,
        cobbleRelief,
        mortarTopY,
        subCurbH: 0.052,
        mortarH: Math.max(0.08, slabThickness + mortarTopY - 0.044),
        cobbleEmbed: 0.036,
        drainOuterW: 0.58,
        drainTopY: -0.004,
        drainH: 0.092,
        hasDrainGrate,
        hasMossTufts
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matMortar = makeMat('mat_cobble_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matStoneMain = makeMat('mat_cobble_main', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.86, metalness: 0.02,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matStoneLight = makeMat('mat_cobble_light', 'stone_mineral', {
        color: pal.stoneLight, roughness: 0.84, metalness: 0.02,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_cobble_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.03,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matCurb = makeMat('mat_cobble_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.87, metalness: 0.03,
        aoYRange: [-L.slabThickness, 0.02]
    });
    const matIron = makeMat('mat_drain_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_tile_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matWater = makeMat('mat_drain_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.8, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_rune_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_mason_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.strokeStyle = 'rgba(42, 46, 54, 0.65)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(218, 224, 232, 0.35)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(42, 46, 54, 0.55)';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? rOut * 0.68 : rOut * 0.42;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.18) * (rOut * 0.16), cy + Math.sin(ang - 0.18) * (rOut * 0.16));
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.lineTo(cx + Math.cos(ang + 0.18) * (rOut * 0.16), cy + Math.sin(ang + 0.18) * (rOut * 0.16));
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(218, 224, 232, 0.42)';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cobble_mortar) matByName.mat_cobble_mortar.color.set(p.mortar);
        if (matByName.mat_cobble_main) matByName.mat_cobble_main.color.set(p.stoneMain);
        if (matByName.mat_cobble_light) matByName.mat_cobble_light.color.set(p.stoneLight);
        if (matByName.mat_cobble_dark) matByName.mat_cobble_dark.color.set(p.stoneDark);
        if (matByName.mat_cobble_curb) matByName.mat_cobble_curb.color.set(p.curb);
        if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_drain_water) matByName.mat_drain_water.color.set(p.water);
        if (matByName.mat_rune_inlay) {
            matByName.mat_rune_inlay.color.set(g);
            setDayEmissive(matByName.mat_rune_inlay, g, 0.18);
            setNightEmissive(matByName.mat_rune_inlay, g, 1.45);
        }
    });

    // Primary: 2.000m x 2.000m flat-mating mortar bed + inset stone sub-footing
    const mortarGeo = makeRoundedBox(L.tileW, L.mortarH, L.tileD, 0.008, {
        segments: 1, smoothness: 2.4, flatAxes: ['x', 'z']
    });
    const mortarBed = markNamedPart(makeMesh('tile_mortar_bed', mortarGeo, matMortar));
    mortarBed.position.set(0, L.mortarTopY - L.mortarH * 0.5, 0);
    animGroup.add(mortarBed);
    mortarGeo.dispose();

    const curbGeo = makeRoundedBox(L.tileW - 0.048, L.subCurbH, L.tileD - 0.048, 0.012, {
        segments: 1, smoothness: 2.4
    });
    const subCurb = markNamedPart(makeMesh('tile_sub_curb', curbGeo, matCurb));
    subCurb.position.set(0, -L.slabThickness + L.subCurbH * 0.5, 0);
    animGroup.add(subCurb);
    curbGeo.dispose();

    // Primary: Staggered 5x5 running-bond cobblestone grid (strictly inside [-0.992, +0.992])
    const stoneMats = [matStoneMain, matStoneLight, matStoneDark];
    const cobbleSeg = lodSeg(2, 1);
    const cobbleH = L.cobbleRelief + L.cobbleEmbed;
    const rowZ = [-0.79, -0.40, 0.00, 0.40, 0.79];
    const rowD = [0.34, 0.34, 0.35, 0.34, 0.34];
    const colSpecs = [
        [[-0.78, 0.37], [-0.36, 0.39], [0.06, 0.37], [0.47, 0.37], [0.82, 0.28]],
        [[-0.82, 0.28], [-0.46, 0.37], [-0.04, 0.39], [0.38, 0.37], [0.78, 0.35]],
        [[-0.78, 0.36], [-0.38, 0.36], [0.00, 0.38], [0.38, 0.36], [0.78, 0.36]],
        [[-0.82, 0.28], [-0.45, 0.38], [-0.02, 0.38], [0.40, 0.37], [0.79, 0.34]],
        [[-0.78, 0.37], [-0.35, 0.39], [0.07, 0.37], [0.48, 0.36], [0.82, 0.28]]
    ];

    let cobbleIdx = 0;
    let decalHostMesh = null;

    for (let r = 0; r < 5; r++) {
        const zc = rowZ[r];
        const zd = rowD[r];
        for (let c = 0; c < 5; c++) {
            const [xc, xw] = colSpecs[r][c];
            const isCenterDrainZone = L.hasDrainGrate && Math.abs(xc) < 0.34 && Math.abs(zc) < 0.34;
            if (isCenterDrainZone) continue;

            cobbleIdx++;
            const jitterH = (rand() - 0.5) * 0.005;
            const tileMat = stoneMats[(r * 3 + c * 2 + Math.floor(rand() * 3)) % stoneMats.length];
            const wActual = xw - 0.018;
            const dActual = zd - 0.018;
            const rad = Math.min(0.024, Math.min(wActual, dActual) * 0.14);
            const geo = bakeConvexEdgeHighlight(makeRoundedBox(wActual, cobbleH, dActual, rad, {
                segments: cobbleSeg, smoothness: smoothVal
            }), 0.08, 0.35);

            const mesh = makeMesh(`cobble_stone_${cobbleIdx}`, geo, tileMat);
            const topY = -0.001 + jitterH;
            mesh.position.set(xc, topY - cobbleH * 0.5, zc);
            mesh.rotation.set(
                (rand() - 0.5) * 0.048,
                (rand() - 0.5) * 0.045,
                (rand() - 0.5) * 0.048
            );
            if (r === 2 && c === 2 && !L.hasDrainGrate) {
                mesh.rotation.set(0, 0, 0);
                mesh.position.set(0, 0.001 - cobbleH * 0.5, 0);
                decalHostMesh = markNamedPart(mesh);
            } else if (r === 0 && c === 0 && L.hasDrainGrate) {
                mesh.rotation.set(0, 0, 0);
                decalHostMesh = markNamedPart(mesh);
            }
            animGroup.add(mesh);
            geo.dispose();
        }
    }

    // Secondary: Central recessed forged-iron floor drain grate OR carved stone medallion
    if (L.hasDrainGrate) {
        const frameGeo = makeRecessedPanel(L.drainOuterW, L.drainH, L.drainOuterW, 0.072, 0.056, 0.010, { upAxis: '+y' });
        const drainFrame = markNamedPart(makeMesh('drain_stone_frame', frameGeo, matCurb));
        drainFrame.position.set(0, L.drainTopY - L.drainH * 0.5, 0);
        animGroup.add(drainFrame);
        frameGeo.dispose();

        const basinW = L.drainOuterW - 0.148;
        const waterGeo = makeRoundedBox(basinW, 0.014, basinW, 0.004, { segments: 1, smoothness: 2.2 });
        const waterPool = markNamedPart(makeMesh('drain_water_basin', waterGeo, matWater, false));
        waterPool.position.set(0, L.drainTopY - 0.044, 0);
        animGroup.add(waterPool);
        waterGeo.dispose();

        const bezelW = L.drainOuterW - 0.104;
        const bezelH = 0.022;
        const barThick = 0.030;
        const bezelGeoX = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, barThick, 0.006, { segments: 1, smoothness: 2.5 }));
        const bezelGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(barThick, bezelH, bezelW - barThick * 1.8, 0.006, { segments: 1, smoothness: 2.5 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const bx = makeMesh(`drain_bezel_${tag}`, bezelGeoX, matIron);
            bx.position.set(0, L.drainTopY - 0.010, sgn * (bezelW * 0.5 - barThick * 0.5));
            animGroup.add(bx);

            const sideTag = sgn > 0 ? 'l' : 'r';
            const bz = makeMesh(`drain_bezel_${sideTag}`, bezelGeoZ, matIron);
            bz.position.set(sgn * (bezelW * 0.5 - barThick * 0.5), L.drainTopY - 0.010, 0);
            animGroup.add(bz);
        }
        bezelGeoX.dispose();
        bezelGeoZ.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.018, bezelW - 0.04, 0.005, { segments: 1, smoothness: 2.5 }));
        const barOffsets = [-0.14, -0.047, 0.047, 0.14];
        for (let i = 0; i < barOffsets.length; i++) {
            const bar = makeMesh(`drain_grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(barOffsets[i], L.drainTopY - 0.012, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW - 0.04, 0.014, 0.028, 0.004, { segments: 1, smoothness: 2.5 }));
        const crossBar = markNamedPart(makeMesh('drain_cross_brace', crossGeo, matIron));
        crossBar.position.set(0, L.drainTopY - 0.020, 0);
        animGroup.add(crossBar);
        crossGeo.dispose();

        const rRivet = 0.018;
        const rivetGeo = new THREE.CylinderGeometry(rRivet * 0.85, rRivet, 0.016, 8);
        const rivetOff = bezelW * 0.5 - 0.018;
        let rIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                rIdx++;
                const rivet = makeMesh(`drain_corner_rivet_${rIdx}`, rivetGeo, matBrass);
                rivet.position.set(sx * rivetOff, L.drainTopY + 0.002, sz * rivetOff);
                animGroup.add(rivet);
            }
        }
        rivetGeo.dispose();
    }

    // Tertiary: Localized corner brass & glowing rune-stud inlays (<= 10% accent area)
    const rStud = 0.024;
    const studHousingGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.018, 8);
    const studCoreGeo = new THREE.CylinderGeometry(rStud * 0.56, rStud * 0.62, 0.014, 8);
    const studCoords = [[-0.58, -0.58], [0.58, -0.58], [-0.58, 0.58], [0.58, 0.58]];
    for (let i = 0; i < studCoords.length; i++) {
        const [sx, sz] = studCoords[i];
        const housing = makeMesh(`tile_rune_bezel_${i + 1}`, studHousingGeo, matBrass);
        housing.position.set(sx, L.mortarTopY + 0.006, sz);
        const core = makeMesh(`tile_rune_gem_${i + 1}`, studCoreGeo, matGlow, false);
        core.position.set(sx, L.mortarTopY + 0.013, sz);
        animGroup.add(housing, core);
    }
    studHousingGeo.dispose();
    studCoreGeo.dispose();

    // Tertiary: Carved mason medallion decal on unobstructed hero flagstone
    if (decalHostMesh) {
        const decalSize = L.hasDrainGrate ? 0.24 : 0.28;
        mountSurfaceDecal('tile_mason_medallion', decalHostMesh, matMedallion, [decalSize, decalSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Tertiary: Crevice moss cushions, ground foliage tufts & tiny pebbles
    if (L.hasMossTufts) {
        const mossSpots = [
            [-0.59, -0.19, 0.068], [0.59, 0.20, 0.072], [-0.19, 0.59, 0.064],
            [0.21, -0.59, 0.070], [-0.88, 0.19, 0.056], [0.87, -0.20, 0.058]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const [mx, mz, rMoss] = mossSpots[i];
            const blobGeo = makeSmoothBlob(rMoss, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2,
                scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: i + 17
            });
            const mossMesh = makeMesh(`tile_moss_patch_${i + 1}`, blobGeo, matMoss);
            mossMesh.position.set(mx, L.mortarTopY + rMoss * 0.12, mz);
            mossMesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(mossMesh);
            blobGeo.dispose();
        }

        const tuftSpots = [[-0.58, -0.20], [0.58, 0.21], [-0.20, 0.58]];
        for (let i = 0; i < tuftSpots.length; i++) {
            const clump = makeGroundFoliageClump(`tile_moss_tuft_${i + 1}`, matMoss, {
                blades: 5, width: 0.032, height: 0.065, tiltDeg: 28, shadow: false
            });
            clump.position.set(tuftSpots[i][0], L.mortarTopY - 0.008, tuftSpots[i][1]);
            clump.rotation.y = rand() * Math.PI * 2;
            animGroup.add(clump);
        }

        const pebbleSpots = [[0.22, 0.59, 0.024], [-0.21, -0.59, 0.022], [0.59, -0.21, 0.026]];
        for (let i = 0; i < pebbleSpots.length; i++) {
            const [px, pz, rPebble] = pebbleSpots[i];
            const pGeo = makeSmoothBlob(rPebble, {
                wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.0,
                scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95, seed: i + 41
            });
            const peb = makeMesh(`tile_crevice_pebble_${i + 1}`, pGeo, matStoneLight);
            peb.position.set(px, L.mortarTopY + rPebble * 0.15, pz);
            animGroup.add(peb);
            pGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}