// Asset: library_ottoman | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic Furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Cozy artisan tufted leather storage ottoman with hinged lid, recessed velvet cavity, brass nailheads & library book storage.

export const meta = {
    id: 'library_ottoman',
    name: 'Library Tufted Ottoman',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_ottoman', 'openable_storage_lid', 'surface_placement'],
    sceneTags: ['ottoman', 'library', 'furniture', 'seating', 'leather', 'wood', 'books', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_walnut', options: ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.10 },
        storageStyle: { type: 'select', group: 'structure', default: 'classic_shelf', options: ['classic_shelf', 'side_caddy', 'minimal_plinth'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxblood Library Ottoman', values: { colorway: 'oxblood_walnut', accentColor: '', widthSpan: 1.05, storageStyle: 'classic_shelf', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Ottoman', values: { colorway: 'cognac_oak', accentColor: '', widthSpan: 0.85, storageStyle: 'minimal_plinth', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Archive Bench', values: { colorway: 'emerald_mahogany', accentColor: '', widthSpan: 1.35, storageStyle: 'classic_shelf', openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Glow', values: { colorway: 'oxblood_walnut', accentColor: '#FF9E2C', widthSpan: 1.05, storageStyle: 'side_caddy', openAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Reading Bench', values: { colorway: 'emerald_mahogany', accentColor: '#66E0FF', widthSpan: 1.20, storageStyle: 'minimal_plinth', openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_wingback_chair', 'library_rolling_bookcase', 'library_reading_table', 'brass_bankers_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'], 'oxblood_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.35, 1.05);
    const storageStyle = pick(options.storageStyle, ['classic_shelf', 'side_caddy', 'minimal_plinth'], 'classic_shelf');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, storageStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_walnut: {
            leather: '#6E262B', leatherDark: '#4D191D', wood: '#6E4726', woodLight: '#8E5E36',
            velvet: '#3A2329', brass: '#D4A24C', iron: '#383E47',
            bookA: '#2D5944', bookB: '#2C4A78', bookC: '#8C3A32', paper: '#EFE4CA',
            glass: '#7AD1A8', glow: '#FF9E2C', plaqueBg: '#F4E8CE', plaqueInk: '#3D2414'
        },
        emerald_mahogany: {
            leather: '#245843', leatherDark: '#173C2D', wood: '#5B2E22', woodLight: '#7D4232',
            velvet: '#1E332C', brass: '#DCAC54', iron: '#323840',
            bookA: '#7A2A34', bookB: '#2F5480', bookC: '#B57A2E', paper: '#F2E8D2',
            glass: '#8FD3F4', glow: '#FFB347', plaqueBg: '#EFE4CC', plaqueInk: '#2B1B12'
        },
        cognac_oak: {
            leather: '#9A562C', leatherDark: '#733D1C', wood: '#9C6B3F', woodLight: '#BC8A5A',
            velvet: '#47362A', brass: '#D8A852', iron: '#3F444C',
            bookA: '#2F6352', bookB: '#7E2E36', bookC: '#32527A', paper: '#F5ECDA',
            glass: '#A4D8B8', glow: '#FFA93A', plaqueBg: '#F6ECD6', plaqueInk: '#3A2414'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLowerShelf = storageStyle === 'classic_shelf';
    const hasSideCaddy = storageStyle === 'classic_shelf' || storageStyle === 'side_caddy';
    const tuftCols = widthSpan >= 1.22 ? 4 : 3;

    const L = strictLayout({
        S,
        seatH: 0.45 * S,
        legH: 0.145 * S,
        plinthH: 0.042 * S,
        bodyW: (widthSpan - 0.04) * S,
        bodyH: 0.165 * S,
        bodyD: 0.58 * S,
        wallT: 0.034 * S,
        plinthW: (widthSpan - 0.004) * S,
        plinthD: 0.616 * S,
        plinthY: 0.162 * S,
        bodyY: 0.258 * S,
        cavityDepth: 0.130 * S,
        cavityFloorY: 0.206 * S,
        lidHingeY: 0.340 * S,
        lidHingeZ: -0.274 * S,
        lidCenterLocalZ: 0.274 * S,
        lidFrameW: (widthSpan - 0.012) * S,
        lidFrameH: 0.028 * S,
        lidFrameD: 0.608 * S,
        cushionW: (widthSpan - 0.022) * S,
        cushionH: 0.088 * S,
        cushionD: 0.598 * S,
        lidTopLocalY: 0.110 * S,
        legInsetX: (widthSpan - 0.04) * 0.5 * S - 0.055 * S,
        legInsetZ: 0.235 * S,
        shelfY: 0.068 * S,
        maxOpenRad: 76 * Math.PI / 180,
        tuftCols,
        hasLowerShelf,
        hasSideCaddy,
        smooth: roleProfile.smoothness || 2.35
    });

    const matLeather = makeMat('mat_ottoman_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLeatherDark = makeMat('mat_ottoman_leather_dark', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matWood = makeMat('mat_ottoman_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodLight = makeMat('mat_ottoman_wood_light', 'wood_natural', {
        color: pal.woodLight, roughness: 0.72, metalness: 0.02
    });
    const matVelvet = makeMat('mat_ottoman_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_ottoman_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_ottoman_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBookA = makeMat('mat_ottoman_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_ottoman_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_ottoman_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_ottoman_paper', 'secondary_trim', { color: pal.paper, roughness: 0.88, metalness: 0.0 });
    const matGlass = makeMat('mat_ottoman_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_ottoman_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ottoman_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.plaqueInk;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.lineWidth = 1.5;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.plaqueInk;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 26px Georgia, serif';
        ctx2d.fillText('ARCHIVE · IV', w * 0.5, h * 0.42, w - 48);
        ctx2d.font = '15px Georgia, serif';
        ctx2d.fillText('READING ROOM', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ottoman_leather) matByName.mat_ottoman_leather.color.set(p.leather);
        if (matByName.mat_ottoman_leather_dark) matByName.mat_ottoman_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_ottoman_wood) matByName.mat_ottoman_wood.color.set(p.wood);
        if (matByName.mat_ottoman_wood_light) matByName.mat_ottoman_wood_light.color.set(p.woodLight);
        if (matByName.mat_ottoman_velvet) matByName.mat_ottoman_velvet.color.set(p.velvet);
        if (matByName.mat_ottoman_brass) matByName.mat_ottoman_brass.color.set(p.brass);
        if (matByName.mat_ottoman_book_a) matByName.mat_ottoman_book_a.color.set(p.bookA);
        if (matByName.mat_ottoman_book_b) matByName.mat_ottoman_book_b.color.set(p.bookB);
        if (matByName.mat_ottoman_book_c) matByName.mat_ottoman_book_c.color.set(p.bookC);
        if (matByName.mat_ottoman_glass) matByName.mat_ottoman_glass.color.set(p.glass);
        if (matByName.mat_ottoman_glow) {
            matByName.mat_ottoman_glow.color.set(g);
            setDayEmissive(matByName.mat_ottoman_glow, g, 0.22);
            setNightEmissive(matByName.mat_ottoman_glow, g, 1.45);
        }
    });

    // 1. Turned Bun Legs, Brass Ferrules & Stretcher Frame
    const legProfile = [
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.028 * S], [0.036 * S, 0.068 * S],
        [0.038 * S, 0.095 * S], [0.028 * S, 0.122 * S], [0.035 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
    ];
    const ferruleProfile = [
        [0, 0], [0.0215 * S, 0], [0.026 * S, 0.032 * S], [0.025 * S, 0.038 * S], [0, 0.038 * S]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);
    const ferruleGeo = makeLatheProfile(ferruleProfile, 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`ottoman_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`ottoman_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `ottoman_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
            [sx * L.legInsetX, L.shelfY, L.legInsetZ],
            0.014 * S, matWood, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    if (L.hasLowerShelf) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `ottoman_long_stretcher_${sz > 0 ? 'f' : 'b'}`,
                [-L.legInsetX, L.shelfY, sz * L.legInsetZ],
                [L.legInsetX, L.shelfY, sz * L.legInsetZ],
                0.014 * S, matWood, { parent: animGroup, embed: 0.018 * S }
            );
        }
        const slatCount = 4;
        const slatW = L.legInsetX * 2 - 0.012 * S;
        const slatD = 0.072 * S;
        for (let i = 0; i < slatCount; i++) {
            const frac = (i / (slatCount - 1)) - 0.5;
            const sz = frac * (L.legInsetZ * 1.68);
            const slat = makeMesh(`ottoman_shelf_slat_${i + 1}`, makeRoundedBox(slatW, 0.016 * S, slatD, 0.004 * S, 1, 2.5), matWoodLight);
            slat.position.set(0, L.shelfY + 0.012 * S, sz);
            animGroup.add(slat);
        }
        const shelfBooks = [
            { x: -0.22 * S, z: 0.02 * S, w: 0.20 * S, h: 0.032 * S, d: 0.25 * S, ry: 0.06, mat: matBookA },
            { x: -0.21 * S, z: 0.01 * S, w: 0.18 * S, h: 0.028 * S, d: 0.22 * S, ry: -0.09, mat: matBookB, yOff: 0.032 * S },
            { x: 0.18 * S, z: -0.02 * S, w: 0.19 * S, h: 0.030 * S, d: 0.24 * S, ry: 0.12, mat: matBookC }
        ];
        shelfBooks.forEach((bk, idx) => {
            const by = L.shelfY + 0.020 * S + bk.h * 0.5 + (bk.yOff || 0);
            const cover = makeMesh(`ottoman_shelf_book_${idx + 1}`, makeRoundedBox(bk.w, bk.h, bk.d, 0.005 * S, 1, 2.4), bk.mat);
            cover.position.set(bk.x, by, bk.z);
            cover.rotation.y = bk.ry + (rand() - 0.5) * 0.04;
            const pages = makeMesh(`ottoman_shelf_pages_${idx + 1}`, makeRoundedBox(bk.w - 0.012 * S, bk.h - 0.008 * S, bk.d - 0.014 * S, 0.002 * S, 1, 2.6), matPaper);
            pages.position.set(0.006 * S, 0, 0);
            cover.add(pages);
            animGroup.add(cover);
        });
    } else {
        makeStrutBetween(
            'ottoman_center_stretcher',
            [-L.legInsetX, L.shelfY, 0],
            [L.legInsetX, L.shelfY, 0],
            0.013 * S, matBrass, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // 2. Stepped Base Plinth, Corner Brass Brackets & True Recessed Storage Trunk
    const plinth = markNamedPart(makeMesh('ottoman_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, L.smooth)), matWood));
    plinth.position.set(0, L.plinthY, 0);
    animGroup.add(plinth);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH + 0.008 * S, 0.068 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`ottoman_corner_bracket_${tag}`, cornerGeo, matBrass);
            brk.position.set(sx * (L.plinthW * 0.5 - 0.026 * S), L.plinthY, sz * (L.plinthD * 0.5 - 0.026 * S));
            animGroup.add(brk);
        }
    }
    cornerGeo.dispose();

    const trunkBody = markNamedPart(makeMesh(
        'ottoman_storage_trunk',
        makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    trunkBody.position.set(0, L.bodyY, 0);
    animGroup.add(trunkBody);

    // Interior velvet liner, wooden divider, warm courtesy LED strip & stowed antique books
    const innerW = L.bodyW - L.wallT * 2 - 0.012 * S;
    const innerD = L.bodyD - L.wallT * 2 - 0.012 * S;
    const innerPad = makeMesh('ottoman_interior_liner', makeRoundedBox(innerW, 0.014 * S, innerD, 0.004 * S, 1, 2.5), matVelvet);
    innerPad.position.set(0, L.cavityFloorY, 0);
    const innerDivider = makeMesh('ottoman_interior_divider', makeRoundedBox(0.018 * S, L.cavityDepth * 0.62, innerD - 0.010 * S, 0.004 * S, 1, 2.5), matWoodLight);
    innerDivider.position.set(innerW * 0.14, L.cavityFloorY + L.cavityDepth * 0.31, 0);
    const courtesyLight = makeMesh('ottoman_interior_light_strip', makeRoundedBox(innerW * 0.42, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    courtesyLight.position.set(0, L.bodyY + L.bodyH * 0.36, -innerD * 0.5 + 0.008 * S);
    animGroup.add(innerPad, innerDivider, courtesyLight);

    const innerBooks = [
        { x: -innerW * 0.22, z: 0.02 * S, w: 0.22 * S, h: 0.036 * S, d: 0.28 * S, ry: 0.08, mat: matBookB, yOff: 0 },
        { x: -innerW * 0.20, z: -0.01 * S, w: 0.19 * S, h: 0.030 * S, d: 0.24 * S, ry: -0.10, mat: matBookA, yOff: 0.036 * S },
        { x: innerW * 0.32, z: 0.01 * S, w: 0.16 * S, h: 0.034 * S, d: 0.25 * S, ry: 0.04, mat: matBookC, yOff: 0 }
    ];
    innerBooks.forEach((bk, idx) => {
        const bMesh = makeMesh(`ottoman_inner_book_${idx + 1}`, makeRoundedBox(bk.w, bk.h, bk.d, 0.005 * S, 1, 2.4), bk.mat);
        bMesh.position.set(bk.x, L.cavityFloorY + 0.008 * S + bk.h * 0.5 + bk.yOff, bk.z);
        bMesh.rotation.y = bk.ry;
        animGroup.add(bMesh);
    });

    // 3. Front & Back Wainscoting Panels, Brass Catalog Plaque & Side Carry Handles
    const frontPanel = markNamedPart(makeMesh(
        'ottoman_front_wainscot',
        makeRecessedPanel(L.bodyW - 0.09 * S, L.bodyH - 0.044 * S, 0.020 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
        matWoodLight
    ));
    frontPanel.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'ottoman_brass_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('ottoman_plaque_decal', plaqueFrame, matPlaqueDecal, [0.152 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPanel = markNamedPart(makeMesh(
        'ottoman_back_wainscot',
        makeRecessedPanel(L.bodyW - 0.09 * S, L.bodyH - 0.044 * S, 0.020 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodLight
    ));
    backPanel.position.set(0, L.bodyY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(backPanel);

    const sidePanelGeo = makeRecessedPanel(0.020 * S, L.bodyH - 0.044 * S, L.bodyD - 0.11 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '+x' });
    const sidePanelNegGeo = makeRecessedPanel(0.020 * S, L.bodyH - 0.044 * S, L.bodyD - 0.11 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '-x' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sp = makeMesh(`ottoman_side_wainscot_${tag}`, sgn > 0 ? sidePanelGeo : sidePanelNegGeo, matWoodLight);
        sp.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyY, 0);
        animGroup.add(sp);

        if (!(sgn > 0 && L.hasSideCaddy)) {
            const esc = makeMesh(`ottoman_handle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.14 * S, 0.004 * S, 1, 2.6)), matBrass);
            esc.position.set(sgn * (L.bodyW * 0.5 + 0.016 * S), L.bodyY + 0.012 * S, 0);
            const handlePts = [
                [sgn * (L.bodyW * 0.5 + 0.018 * S), L.bodyY + 0.016 * S, -0.045 * S],
                [sgn * (L.bodyW * 0.5 + 0.042 * S), L.bodyY - 0.018 * S, -0.038 * S],
                [sgn * (L.bodyW * 0.5 + 0.042 * S), L.bodyY - 0.018 * S, 0.038 * S],
                [sgn * (L.bodyW * 0.5 + 0.018 * S), L.bodyY + 0.016 * S, 0.045 * S]
            ];
            const bail = makeMesh(`ottoman_carry_handle_${tag}`, makeTaperedTube(handlePts, 0.0075 * S, 12, 8), matBrass);
            animGroup.add(esc, bail);
        }
    }
    sidePanelGeo.dispose();
    sidePanelNegGeo.dispose();

    // 4. Optional Asymmetric Side Book Caddy & Clip-On Brass Reading Mini-Lamp (+X side, below lid sweep)
    if (L.hasSideCaddy) {
        const cx = L.bodyW * 0.5 + 0.068 * S;
        const caddyW = 0.115 * S;
        const caddyH = 0.145 * S;
        const caddyD = 0.36 * S;
        const caddyBox = markNamedPart(makeMesh(
            'ottoman_side_book_caddy',
            makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        caddyBox.position.set(cx, L.bodyY - 0.014 * S, 0);
        animGroup.add(caddyBox);

        for (const sz of [-0.12 * S, 0.12 * S]) {
            makeStrutBetween(
                `ottoman_caddy_bracket_${sz > 0 ? 'f' : 'b'}`,
                [L.bodyW * 0.5 - 0.010 * S, L.bodyY - 0.072 * S, sz],
                [cx + caddyW * 0.32, L.bodyY - 0.072 * S, sz],
                0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const caddyBooks = [
            { z: -0.07 * S, rz: -0.08, h: 0.18 * S, d: 0.12 * S, mat: matBookA },
            { z: 0.04 * S, rz: -0.14, h: 0.16 * S, d: 0.11 * S, mat: matBookC }
        ];
        caddyBooks.forEach((bk, idx) => {
            const bm = makeMesh(`ottoman_caddy_book_${idx + 1}`, makeRoundedBox(0.032 * S, bk.h, bk.d, 0.004 * S, 1, 2.4), bk.mat);
            bm.position.set(cx + 0.004 * S, L.bodyY + 0.032 * S, bk.z);
            bm.rotation.z = bk.rz;
            animGroup.add(bm);
        });

        // Clip-on Brass Library Mini-Lamp on the aft corner of the side caddy (strictly outside lid sweep)
        const lampX = cx + 0.036 * S;
        const lampZ = -caddyD * 0.42;
        const lampBase = makeMesh('ottoman_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.038 * S, 0.006 * S, 1, 2.5)), matBrass);
        lampBase.position.set(lampX, L.bodyY + caddyH * 0.45, lampZ);
        animGroup.add(lampBase);

        const armPts = [
            [lampX, L.bodyY + caddyH * 0.46, lampZ],
            [lampX + 0.045 * S, L.bodyY + caddyH * 0.5 + 0.12 * S, lampZ - 0.015 * S],
            [lampX + 0.028 * S, L.bodyY + caddyH * 0.5 + 0.22 * S, lampZ + 0.030 * S]
        ];
        const lampArm = makeMesh('ottoman_lamp_gooseneck', makeTaperedTube(armPts, [0.009 * S, 0.007 * S, 0.007 * S], 10, 8), matBrass);
        const shadeGeo = makeLatheProfile([[0, 0.068 * S], [0.020 * S, 0.068 * S], [0.056 * S, 0], [0.048 * S, 0], [0.016 * S, 0.058 * S], [0, 0.058 * S]], 12);
        const lampShade = markNamedPart(makeMesh('ottoman_lamp_shade', shadeGeo, matGlass));
        lampShade.position.set(lampX + 0.025 * S, L.bodyY + caddyH * 0.5 + 0.168 * S, lampZ + 0.042 * S);
        lampShade.rotation.set(0.28, 0, 0.18);
        const lampBulb = makeMesh('ottoman_lamp_bulb', new THREE.SphereGeometry(0.020 * S, 8, 6), matGlow, false);
        lampBulb.position.set(lampX + 0.028 * S, L.bodyY + caddyH * 0.5 + 0.184 * S, lampZ + 0.048 * S);
        animGroup.add(lampArm, lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // 5. Rear Brass Strap Hinges (Lower Leaves on Trunk) + Zeroed Hinged Lid Assembly
    const hingeSpanX = L.bodyW * 0.30;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const knuckleGeo = makeLatheProfile([[0, -0.024 * S], [0.0095 * S, -0.024 * S], [0.0095 * S, 0.024 * S], [0, 0.024 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowLeaf = makeMesh(`ottoman_hinge_low_${tag}`, leafGeo, matBrass);
        lowLeaf.position.set(sgn * hingeSpanX, L.lidHingeY - 0.026 * S, -L.bodyD * 0.5 - 0.005 * S);
        const knuckle = makeMesh(`ottoman_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sgn * hingeSpanX, L.lidHingeY, L.lidHingeZ - 0.022 * S);
        animGroup.add(lowLeaf, knuckle);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upLeaf = makeMesh(`ottoman_hinge_up_${tag}`, leafGeo, matBrass);
        upLeaf.position.set(sgn * hingeSpanX, 0.022 * S, -0.028 * S);
        lidOpenOffset.add(upLeaf);
    }
    leafGeo.dispose();
    knuckleGeo.dispose();

    // Lid wooden frame, underside velvet liner, plump tufted leather cushion & perimeter welt piping
    const lidFrame = markNamedPart(makeMesh(
        'ottoman_lid_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidFrameW, L.lidFrameH, L.lidFrameD, 0.008 * S, 2, L.smooth)),
        matWood
    ));
    lidFrame.position.set(0, L.lidFrameH * 0.5, L.lidCenterLocalZ);

    const lidUnderLiner = makeMesh(
        'ottoman_lid_under_liner',
        makeRoundedBox(innerW - 0.008 * S, 0.010 * S, innerD - 0.008 * S, 0.003 * S, 1, 2.5),
        matVelvet
    );
    lidUnderLiner.position.set(0, 0.002 * S, L.lidCenterLocalZ);

    const cushion = markNamedPart(makeMesh(
        'ottoman_tufted_cushion',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.036 * S, 3, 2.2),
        matLeather
    ));
    cushion.position.set(0, L.lidFrameH + L.cushionH * 0.5 - 0.006 * S, L.lidCenterLocalZ);
    lidOpenOffset.add(lidFrame, lidUnderLiner, cushion);

    const pw = L.cushionW * 0.495;
    const pd = L.cushionD * 0.495;
    const py = L.lidFrameH + 0.004 * S;
    const cz = L.lidCenterLocalZ;
    const pipingPts = [
        [-pw, py, cz - pd], [pw, py, cz - pd], [pw, py, cz + pd], [-pw, py, cz + pd]
    ];
    const pipingMesh = makeMesh('ottoman_cushion_piping', makeTaperedTube(pipingPts, 0.0085 * S, 24, 6, { closed: true }), matLeatherDark);
    lidOpenOffset.add(pipingMesh);

    // Diamond Tufting Buttons & Crease Welts on Cushion Top
    const rButton = 0.014 * S;
    const buttonGeo = makeLatheProfile([[0, 0], [rButton, 0], [rButton * 0.92, 0.008 * S], [rButton * 0.45, 0.012 * S], [0, 0.012 * S]], 10);
    const rosetteGeo = makeLatheProfile([[0, 0], [rButton * 1.45, 0], [rButton * 1.35, 0.005 * S], [0, 0.005 * S]], 10);
    const tuftRows = 2;
    const tuftY = L.lidTopLocalY - 0.004 * S;
    for (let r = 0; r < tuftRows; r++) {
        const rz = L.lidCenterLocalZ + (r === 0 ? -0.115 * S : 0.115 * S);
        for (let c = 0; c < L.tuftCols; c++) {
            const frac = (c / (L.tuftCols - 1)) - 0.5;
            const rx = frac * (L.cushionW * 0.62);
            const ros = makeMesh(`ottoman_tuft_rosette_${r}_${c}`, rosetteGeo, matLeatherDark);
            ros.position.set(rx, tuftY - 0.002 * S, rz);
            const btn = makeMesh(`ottoman_tuft_button_${r}_${c}`, buttonGeo, matBrass);
            btn.position.set(rx, tuftY, rz);
            lidOpenOffset.add(ros, btn);
        }
    }
    buttonGeo.dispose();
    rosetteGeo.dispose();

    // Front Brass Lift Pull & Chunky Brass Nailhead Stud Trim around Lid Skirt
    const liftPull = markNamedPart(makeMesh(
        'ottoman_lid_lift_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.6)),
        matBrass
    ));
    liftPull.position.set(0, L.lidFrameH * 0.5, L.lidCenterLocalZ + L.lidFrameD * 0.5 + 0.012 * S);
    lidOpenOffset.add(liftPull);

    const rStud = 0.0075 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 6, 5);
    const studCountFront = 6;
    for (let i = 0; i < studCountFront; i++) {
        const frac = (i / (studCountFront - 1)) - 0.5;
        const sx = frac * (L.lidFrameW * 0.84);
        if (Math.abs(sx) < 0.08 * S) continue;
        const sf = makeMesh(`ottoman_stud_front_${i + 1}`, studGeo, matBrass);
        sf.position.set(sx, L.lidFrameH * 0.5, L.lidCenterLocalZ + L.lidFrameD * 0.5 + 0.003 * S);
        const sb = makeMesh(`ottoman_stud_back_${i + 1}`, studGeo, matBrass);
        sb.position.set(sx, L.lidFrameH * 0.5, L.lidCenterLocalZ - L.lidFrameD * 0.5 - 0.003 * S);
        lidOpenOffset.add(sf, sb);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 4; i++) {
            const frac = (i / 3) - 0.5;
            const sz = L.lidCenterLocalZ + frac * (L.lidFrameD * 0.78);
            const ss = makeMesh(`ottoman_stud_${tag}_${i + 1}`, studGeo, matBrass);
            ss.position.set(sgn * (L.lidFrameW * 0.5 + 0.003 * S), L.lidFrameH * 0.5, sz);
            lidOpenOffset.add(ss);
        }
    }
    studGeo.dispose();

    // 6. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('seat_point', animGroup, [0, L.seatH, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', lidOpenOffset, [0, L.lidTopLocalY, L.lidCenterLocalZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_ottoman_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}