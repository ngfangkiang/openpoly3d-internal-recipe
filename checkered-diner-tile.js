// Asset: checkered_diner_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m x 2m retro 1950s checkered diner modular floor tile (top-center y=0, grid-locked)
// Sculpted beveled tiles over recessed matte grout, brass/chrome inlay border, and center crest medallion

export const meta = {
    id: 'checkered_diner_tile',
    name: 'Checkered Diner Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['diner', 'retro', 'checkered', 'tile', 'floor', 'modular', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_bw', options: ['classic_bw', 'cherry_cream', 'mint_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        tileGrid: { type: 'select', group: 'structure', default: '4x4', options: ['4x4', '6x6'] },
        hasBrassInlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic B&W Diner', values: { colorway: 'classic_bw', accentColor: '', slabDepth: 0.14, tileGrid: '4x4', hasBrassInlay: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Checker', values: { colorway: 'classic_bw', accentColor: '', slabDepth: 0.10, tileGrid: '4x4', hasBrassInlay: false, nightMode: false } },
        grand_max: { label: 'Cherry 6x6 Inlay', values: { colorway: 'cherry_cream', accentColor: '', slabDepth: 0.22, tileGrid: '6x6', hasBrassInlay: true, nightMode: false } },
        night_or_state: { label: 'Neon Cove Night', values: { colorway: 'classic_bw', accentColor: '#00E5FF', slabDepth: 0.16, tileGrid: '4x4', hasBrassInlay: true, nightMode: true } },
        alt_silhouette: { label: 'Retro Mint 6x6', values: { colorway: 'mint_teal', accentColor: '#FF9E2C', slabDepth: 0.18, tileGrid: '6x6', hasBrassInlay: false, nightMode: false } }
    },
    relatedAssets: ['retro_diner_booth', 'chrome_diner_stool', 'neon_diner_jukebox', 'checkered_diner_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_bw', 'cherry_cream', 'mint_teal'], 'classic_bw');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.10, 0.22, 0.14);
    const tileGrid = pick(options.tileGrid, ['4x4', '6x6'], '4x4');
    const hasBrassInlay = options.hasBrassInlay !== undefined ? Boolean(options.hasBrassInlay) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, tileGrid, hasBrassInlay, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_bw: {
            tileDark: '#262A32',
            tileLight: '#F7F1E3',
            grout: '#6B727E',
            subfloor: '#525964',
            trimMetal: '#D4A24C',
            chrome: '#C2CDD8',
            neon: '#FF3B6B'
        },
        cherry_cream: {
            tileDark: '#B8323E',
            tileLight: '#FFF4E0',
            grout: '#7A6E65',
            subfloor: '#5A524C',
            trimMetal: '#D8A852',
            chrome: '#C8D2DC',
            neon: '#FF9E2C'
        },
        mint_teal: {
            tileDark: '#2E8B7E',
            tileLight: '#F5EFE2',
            grout: '#647573',
            subfloor: '#4B5858',
            trimMetal: '#C9D3DC',
            chrome: '#DCE4EC',
            neon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_bw;
    const neonHex = resolveHex(accentColor, pal.neon);
    const gridN = tileGrid === '6x6' ? 6 : 4;
    const borderMargin = hasBrassInlay ? 0.036 : 0.008;

    const L = strictLayout({
        tileSpan: 2.0,
        slabDepth,
        gridN,
        tileThick: 0.024,
        groutDrop: 0.006,
        groutThick: 0.026,
        subfloorH: Math.max(0.056, slabDepth - 0.032),
        borderMargin,
        innerSpan: 2.0 - borderMargin * 2,
        groutGap: tileGrid === '6x6' ? 0.011 : 0.014,
        inlayW: 0.024,
        inlayH: 0.020,
        inlayCenter: 0.984,
        rMedallion: 0.135,
        rCornerStud: 0.012
    });

    const matSubfloor = makeMat('mat_diner_subfloor', 'stone_mineral', {
        color: pal.subfloor,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.slabDepth, 0]
    });
    const matGrout = makeMat('mat_diner_grout', 'stone_mineral', {
        color: pal.grout,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.slabDepth, 0]
    });
    const matTileDark = makeMat('mat_tile_dark', 'primary_surface', {
        color: pal.tileDark,
        roughness: 0.24,
        metalness: 0.06,
        clearcoat: 0.35,
        clearcoatRoughness: 0.18,
        surfaceFinish: 'glossy',
        aoYRange: [-L.tileThick, 0]
    });
    const matTileLight = makeMat('mat_tile_light', 'secondary_trim', {
        color: pal.tileLight,
        roughness: 0.28,
        metalness: 0.04,
        clearcoat: 0.30,
        clearcoatRoughness: 0.22,
        surfaceFinish: 'glossy',
        aoYRange: [-L.tileThick, 0]
    });
    const matBrass = makeMat('mat_diner_brass', 'metal_hardware', {
        color: pal.trimMetal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_diner_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matNeon = makeMat('mat_diner_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_diner_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx.fillStyle = pal.tileDark;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trimMetal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.tileLight;
        const spikes = 8;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const ang = (i * Math.PI) / spikes - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOuter * 0.62 : rOuter * 0.22;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = neonHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.tileLight;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50s DINER', cx, cy + rOuter * 0.66, w * 0.54);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.24,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_bw;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_tile_dark) matByName.mat_tile_dark.color.set(p.tileDark);
        if (matByName.mat_tile_light) matByName.mat_tile_light.color.set(p.tileLight);
        if (matByName.mat_diner_grout) matByName.mat_diner_grout.color.set(p.grout);
        if (matByName.mat_diner_subfloor) matByName.mat_diner_subfloor.color.set(p.subfloor);
        if (matByName.mat_diner_brass) matByName.mat_diner_brass.color.set(p.trimMetal);
        if (matByName.mat_diner_chrome) matByName.mat_diner_chrome.color.set(p.chrome);
        if (matByName.mat_diner_neon) {
            matByName.mat_diner_neon.color.set(nHex);
            setDayEmissive(matByName.mat_diner_neon, nHex, 0.22);
            setNightEmissive(matByName.mat_diner_neon, nHex, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Primary flat-mating structural subfloor slab & mortar grout bed (locked 2.000m x 2.000m)
    const subfloorGeo = makeRoundedBox(L.tileSpan, L.subfloorH, L.tileSpan, 0.008, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z']
    });
    const subfloorMesh = markNamedPart(makeMesh('diner_subfloor_slab', subfloorGeo, matSubfloor));
    subfloorMesh.position.set(0, -L.slabDepth + L.subfloorH * 0.5, 0);
    animGroup.add(subfloorMesh);
    subfloorGeo.dispose();

    const groutGeo = makeRoundedBox(L.tileSpan, L.groutThick, L.tileSpan, 0.005, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z']
    });
    const groutMesh = markNamedPart(makeMesh('diner_grout_bed', groutGeo, matGrout));
    groutMesh.position.set(0, -L.groutDrop - L.groutThick * 0.5, 0);
    animGroup.add(groutMesh);
    groutGeo.dispose();

    // Underside structural cross-joists (for clean bottom/side 3/4 silhouette, inset strictly inside slab)
    const joistH = 0.018;
    const joistGeo = makeRoundedBox(1.84, joistH, 0.14, 0.006, 1, 2.4);
    for (const [ji, jz] of [[1, -0.52], [2, 0.52]]) {
        const joist = makeMesh(`subfloor_joist_${ji}`, joistGeo, matSubfloor);
        joist.position.set(0, -L.slabDepth + joistH * 0.5 + 0.006, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // Side apron chrome channels (strictly inset <= 0.997m so zero inter-tile Z-fighting)
    const apronH = Math.min(0.032, L.subfloorH * 0.45);
    const apronY = -L.slabDepth * 0.56;
    const apronGeoX = makeRoundedBox(1.94, apronH, 0.014, 0.004, 1, 2.5);
    const apronGeoZ = makeRoundedBox(0.014, apronH, 1.94, 0.004, 1, 2.5);
    for (const [tag, pos, geo] of [
        ['n', [0, apronY, -0.990], apronGeoX],
        ['s', [0, apronY, 0.990], apronGeoX],
        ['w', [-0.990, apronY, 0], apronGeoZ],
        ['e', [0.990, apronY, 0], apronGeoZ]
    ]) {
        const apron = makeMesh(`edge_apron_${tag}`, geo, matChrome);
        apron.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(apron);
    }
    apronGeoX.dispose();
    apronGeoZ.dispose();

    // 4 recessed alignment corner lugs on lower skirt
    const lugGeo = makeRoundedBox(0.06, 0.026, 0.06, 0.006, 1, 2.4);
    const cornerSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const lug = makeMesh(`corner_lug_${i + 1}`, lugGeo, matBrass);
        lug.position.set(sx * 0.964, -L.slabDepth + 0.020, sz * 0.964);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 2. Secondary sculpted beveled ceramic/vinyl checkered tiles (flush top surface at y = 0.0)
    const cellSize = L.innerSpan / L.gridN;
    const tileW = cellSize - L.groutGap;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, L.tileThick, tileW, 0.007, 1, 2.4));

    for (let r = 0; r < L.gridN; r++) {
        for (let c = 0; c < L.gridN; c++) {
            const isDark = (r + c) % 2 === 0;
            const cx = -L.innerSpan * 0.5 + (c + 0.5) * cellSize;
            const cz = -L.innerSpan * 0.5 + (r + 0.5) * cellSize;
            const microY = (rand() - 0.5) * 0.0008;
            const tile = makeMesh(`diner_tile_r${r + 1}_c${c + 1}`, tileGeo, isDark ? matTileDark : matTileLight);
            tile.position.set(cx, -L.tileThick * 0.5 + microY, cz);
            if ((r === 0 && c === 0) || (r === 0 && c === 1)) {
                markNamedPart(tile);
            }
            animGroup.add(tile);
        }
    }
    tileGeo.dispose();

    // 3. Tertiary architectural brass/chrome inlay perimeter, neon cove & center diner crest medallion
    if (hasBrassInlay) {
        const stripLen = L.inlayCenter * 2 - L.inlayW * 0.9;
        const stripGeoX = bakeConvexEdgeHighlight(makeRoundedBox(stripLen, L.inlayH, L.inlayW, 0.004, 1, 2.5));
        const stripGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.inlayW, L.inlayH, stripLen, 0.004, 1, 2.5));
        const stripY = -L.inlayH * 0.5 - 0.001;

        for (const [tag, pos, geo] of [
            ['n', [0, stripY, -L.inlayCenter], stripGeoX],
            ['s', [0, stripY, L.inlayCenter], stripGeoX],
            ['w', [-L.inlayCenter, stripY, 0], stripGeoZ],
            ['e', [L.inlayCenter, stripY, 0], stripGeoZ]
        ]) {
            const strip = markNamedPart(makeMesh(`brass_inlay_${tag}`, geo, matBrass));
            strip.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(strip);
        }
        stripGeoX.dispose();
        stripGeoZ.dispose();

        // Localized neon accent cove strips nestled inside the brass perimeter channel (<= 3% surface area)
        const neonW = 0.006;
        const neonH = 0.005;
        const neonLen = stripLen - 0.08;
        const neonGeoX = makeRoundedBox(neonLen, neonH, neonW, 0.0015, 1, 2.4);
        const neonGeoZ = makeRoundedBox(neonW, neonH, neonLen, 0.0015, 1, 2.4);
        const neonY = -0.0004 - neonH * 0.5;
        for (const [tag, pos, geo] of [
            ['n', [0, neonY, -L.inlayCenter], neonGeoX],
            ['s', [0, neonY, L.inlayCenter], neonGeoX],
            ['w', [-L.inlayCenter, neonY, 0], neonGeoZ],
            ['e', [L.inlayCenter, neonY, 0], neonGeoZ]
        ]) {
            const neon = makeMesh(`neon_cove_${tag}`, geo, matNeon, false);
            neon.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(neon);
        }
        neonGeoX.dispose();
        neonGeoZ.dispose();

        // 4 corner brass rosette studs (max extent 0.984 + 0.012 = 0.996m <= 0.998m)
        const studGeo = makeLatheProfile([
            [0, 0],
            [L.rCornerStud, 0],
            [L.rCornerStud, 0.014],
            [L.rCornerStud * 0.78, 0.019],
            [0, 0.020]
        ], 10);
        for (let i = 0; i < cornerSigns.length; i++) {
            const [sx, sz] = cornerSigns[i];
            const stud = makeMesh(`inlay_corner_stud_${i + 1}`, studGeo, matChrome);
            stud.position.set(sx * L.inlayCenter, -0.0195, sz * L.inlayCenter);
            animGroup.add(stud);
        }
        studGeo.dispose();

        // Center recessed retro brass medallion disc + circular starburst crest decal
        const medBezelGeo = makeLatheProfile([
            [0, 0],
            [L.rMedallion, 0],
            [L.rMedallion, 0.016],
            [L.rMedallion * 0.94, 0.021],
            [0, 0.021]
        ], 24);
        const medBezel = markNamedPart(makeMesh('diner_center_medallion', medBezelGeo, matBrass));
        medBezel.position.set(0, -0.0195, 0);
        animGroup.add(medBezel);
        medBezelGeo.dispose();

        const decalDiam = L.rMedallion * 2 * 0.86;
        mountSurfaceDecal('diner_medallion_crest', medBezel, matMedallionDecal, [decalDiam, decalDiam], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0025,
            strictOffset: true
        });
    }

    // Standard modular 2m sockets + tile center placement socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_diner_tile_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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