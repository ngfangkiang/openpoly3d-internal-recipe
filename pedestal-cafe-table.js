// Asset: pedestal_cafe_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Parisian pedestal cafe table with cast-iron scroll feet, brass footrest ring, selectable tabletop, and cozy bistro vignette.
export const meta = {
    id: 'pedestal_cafe_table',
    name: 'Pedestal Cafe Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.60, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'cafe_bistro', 'surface_placement'],
    sceneTags: ['table', 'cafe', 'bistro', 'pedestal', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bistro_marble_brass', options: ['bistro_marble_brass', 'walnut_cast_iron', 'terracotta_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        topShape: { type: 'select', group: 'structure', default: 'round', options: ['round', 'square_chamfer'] },
        tableWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        hasTabletopProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Marble Bistro', values: { colorway: 'bistro_marble_brass', accentColor: '', topShape: 'round', tableWidth: 0.78, hasTabletopProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso Stand', values: { colorway: 'walnut_cast_iron', accentColor: '', topShape: 'round', tableWidth: 0.62, hasTabletopProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Patio Dining', values: { colorway: 'terracotta_oak', accentColor: '', topShape: 'square_chamfer', tableWidth: 0.96, hasTabletopProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Bistro Night', values: { colorway: 'walnut_cast_iron', accentColor: '#FF9E2C', topShape: 'round', tableWidth: 0.84, hasTabletopProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Square Terrace Table', values: { colorway: 'terracotta_oak', accentColor: '#FFF2A6', topShape: 'square_chamfer', tableWidth: 0.74, hasTabletopProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bentwood_cafe_chair', 'espresso_bar_counter', 'sidewalk_chalkboard_menu', 'patio_string_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bistro_marble_brass', 'walnut_cast_iron', 'terracotta_oak'], 'bistro_marble_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topShape = pick(options.topShape, ['round', 'square_chamfer'], 'round');
    const tableWidth = clamp(options.tableWidth, 0.62, 0.96, 0.78);
    const hasTabletopProps = options.hasTabletopProps !== undefined ? Boolean(options.hasTabletopProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, topShape, tableWidth, hasTabletopProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bistro_marble_brass: { top: '#F3EEE4', iron: '#2C313A', brass: '#D4A24C', wood: '#7D512D', ceramic: '#FFF8EE', glow: '#FFAD42' },
        walnut_cast_iron: { top: '#784B2A', iron: '#252930', brass: '#C69342', wood: '#5A361C', ceramic: '#F2E7D8', glow: '#FF9E2C' },
        terracotta_oak: { top: '#C78E5C', iron: '#38424D', brass: '#D9AE62', wood: '#9C6B3F', ceramic: '#C95A42', glow: '#FFE28A' }
    };
    const pal = PALETTES[colorway] || PALETTES.bistro_marble_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableWidth * S,
        topHalfW: tableWidth * 0.5 * S,
        tableH: 0.76 * S,
        topThick: 0.044 * S,
        underTopY: (0.76 - 0.044) * S,
        rBase: 0.195 * S,
        footSpan: 0.255 * S,
        rFootRing: 0.165 * S,
        footRingY: 0.195 * S,
        rColumn: 0.046 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matTop = makeMat('mat_table_top', 'primary_surface', {
        color: pal.top,
        roughness: colorway === 'bistro_marble_brass' ? 0.58 : 0.72,
        metalness: 0.02,
        microKind: colorway === 'bistro_marble_brass' ? 'stone' : 'wood'
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matWoodTrim = makeMat('mat_table_wood_trim', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_table_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.04
    });
    const matCoffee = makeMat('mat_table_coffee', 'secondary_trim', {
        color: '#3D2214', roughness: 0.12, metalness: 0.04
    });
    const matGlassJar = makeMat('mat_table_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('decal_cafe_menu', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = Math.max(4, w * 0.024);
        ctx2d.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = Math.max(2, w * 0.01);
        ctx2d.strokeRect(w * 0.11, h * 0.095, w * 0.78, h * 0.81);
        ctx2d.fillStyle = '#3B2314';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = `bold ${Math.round(w * 0.15)}px Georgia, serif`;
        ctx2d.fillText('CAFE', w * 0.5, h * 0.23, w * 0.72);
        ctx2d.fillStyle = '#C9893B';
        ctx2d.fillRect(w * 0.28, h * 0.31, w * 0.44, h * 0.016);
        ctx2d.fillStyle = '#4E3424';
        ctx2d.font = `600 ${Math.round(w * 0.085)}px sans-serif`;
        ctx2d.fillText('ESPRESSO', w * 0.5, h * 0.46, w * 0.70);
        ctx2d.fillText('CAFE LATTE', w * 0.5, h * 0.60, w * 0.70);
        ctx2d.fillText('CROISSANT', w * 0.5, h * 0.74, w * 0.70);
        ctx2d.fillStyle = '#8C6239';
        ctx2d.font = `italic ${Math.round(w * 0.068)}px Georgia, serif`;
        ctx2d.fillText('Fresh Daily', w * 0.5, h * 0.86, w * 0.66);
    }, { size: 256, roughness: 0.74, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bistro_marble_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_wood_trim) matByName.mat_table_wood_trim.color.set(p.wood);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    // 1. Cast-iron stepped pedestal plinth & decorative brass base ring
    const plinthGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase, 0.008 * S],
        [L.rBase * 0.96, 0.036 * S],
        [L.rBase * 0.76, 0.062 * S],
        [L.rBase * 0.64, 0.098 * S],
        [L.rBase * 0.44, 0.135 * S],
        [0, 0.142 * S]
    ], 20);
    const plinthMesh = markNamedPart(makeMesh('table_base_plinth', plinthGeo, matIron));
    animGroup.add(plinthMesh);

    const baseRingGeo = makeLatheProfile([
        [0, 0.078 * S],
        [L.rBase * 0.73, 0.078 * S],
        [L.rBase * 0.76, 0.094 * S],
        [L.rBase * 0.69, 0.108 * S],
        [0, 0.108 * S]
    ], 20);
    const baseRingMesh = makeMesh('table_base_brass_ring', baseRingGeo, matBrass);
    animGroup.add(baseRingMesh);

    // 2. Four radial sculpted bistro scroll feet with brass glides & anchor bolts
    const padGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.032 * S, 0.012 * S],
        [0.024 * S, 0.026 * S],
        [0, 0.028 * S]
    ], 12);
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const scrollPts = [
            [cx * (L.rBase * 0.36), 0.126 * S, cz * (L.rBase * 0.36)],
            [cx * (L.rBase * 0.78), 0.102 * S, cz * (L.rBase * 0.78)],
            [cx * (L.footSpan * 0.88), 0.060 * S, cz * (L.footSpan * 0.88)],
            [cx * L.footSpan, 0.020 * S, cz * L.footSpan]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S], 10, 8, {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
        });
        const scrollMesh = markNamedPart(makeMesh(`table_foot_scroll_${i}`, scrollGeo, matIron));
        const padMesh = makeMesh(`table_foot_pad_${i}`, padGeo, matBrass);
        padMesh.position.set(cx * L.footSpan, 0, cz * L.footSpan);
        const boltMesh = makeMesh(`table_foot_bolt_${i}`, boltGeo, matBrass);
        boltMesh.position.set(cx * (L.rBase * 0.54), 0.120 * S, cz * (L.rBase * 0.54));
        boltMesh.rotation.y = -ang;
        animGroup.add(scrollMesh, padMesh, boltMesh);
    }

    // 3. Turned bistro baluster column & dual brass collars
    const colGeo = makeLatheProfile([
        [0, 0.118 * S],
        [L.rColumn * 1.48, 0.118 * S],
        [L.rColumn * 1.60, 0.170 * S],
        [L.rColumn * 1.05, 0.235 * S],
        [L.rColumn * 0.88, 0.340 * S],
        [L.rColumn * 0.96, 0.450 * S],
        [L.rColumn * 0.84, 0.560 * S],
        [L.rColumn * 1.18, 0.650 * S],
        [L.rColumn * 1.52, L.underTopY + 0.010 * S],
        [0, L.underTopY + 0.010 * S]
    ], 18);
    const colMesh = markNamedPart(makeMesh('table_column_shaft', colGeo, matIron));
    animGroup.add(colMesh);

    const lowCollarGeo = makeLatheProfile([
        [0, 0.222 * S],
        [L.rColumn * 1.24, 0.222 * S],
        [L.rColumn * 1.32, 0.238 * S],
        [L.rColumn * 1.20, 0.254 * S],
        [0, 0.254 * S]
    ], 16);
    const highCollarGeo = makeLatheProfile([
        [0, 0.552 * S],
        [L.rColumn * 1.12, 0.552 * S],
        [L.rColumn * 1.22, 0.568 * S],
        [L.rColumn * 1.10, 0.584 * S],
        [0, 0.584 * S]
    ], 16);
    animGroup.add(
        makeMesh('table_column_collar_low', lowCollarGeo, matBrass),
        makeMesh('table_column_collar_high', highCollarGeo, matBrass)
    );

    // 4. Brass footrest ring & 4 radial spokes
    const ringPts = [];
    const ringCount = 24;
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rFootRing, L.footRingY, Math.sin(a) * L.rFootRing]);
    }
    const footRingGeo = makeTaperedTube(ringPts, 0.011 * S, 24, 8, { closed: true, profile: 'round' });
    const footRingMesh = markNamedPart(makeMesh('table_footrest_ring', footRingGeo, matBrass));
    animGroup.add(footRingMesh);

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `table_footrest_spoke_${i}`,
            [cx * (L.rColumn * 0.80), L.footRingY, cz * (L.rColumn * 0.80)],
            [cx * L.rFootRing, L.footRingY, cz * L.rFootRing],
            0.009 * S,
            matIron,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );
    }

    // 5. Under-table spider mounting hub, 4 support ribs & twin brass bag hooks
    const spiderHub = markNamedPart(makeMesh(
        'table_spider_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.18 * S, 0.008 * S, 2, 2.4)),
        matIron
    ));
    spiderHub.position.set(0, L.underTopY - 0.010 * S, 0);
    animGroup.add(spiderHub);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const reach = L.topHalfW * 0.62;
        makeStrutBetween(
            `table_spider_arm_${i}`,
            [cx * 0.055 * S, L.underTopY - 0.036 * S, cz * 0.055 * S],
            [cx * reach, L.underTopY - 0.006 * S, cz * reach],
            [0.013 * S, 0.009 * S],
            matIron,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hookPts = [
            [sgn * (L.rColumn * 1.15), L.underTopY - 0.042 * S, 0],
            [sgn * (L.rColumn * 1.85), L.underTopY - 0.052 * S, 0],
            [sgn * (L.rColumn * 2.10), L.underTopY - 0.088 * S, 0],
            [sgn * (L.rColumn * 1.72), L.underTopY - 0.098 * S, 0]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.0055 * S], 10, 6);
        const hookMesh = makeMesh(`table_bag_hook_${tag}`, hookGeo, matBrass);
        animGroup.add(hookMesh);
    }

    // 6. Hero Tabletop (Round Parisian bullnose OR Chamfered Square with brass edge band)
    let topMesh;
    if (topShape === 'round') {
        const rSlab = L.topHalfW - 0.006 * S;
        const topSlabGeo = makeLatheProfile([
            [0, L.underTopY],
            [rSlab * 0.96, L.underTopY],
            [rSlab, L.underTopY + L.topThick * 0.28],
            [rSlab, L.tableH - L.topThick * 0.22],
            [rSlab * 0.96, L.tableH],
            [0, L.tableH]
        ], 28);
        topMesh = markNamedPart(makeMesh('table_top_slab', topSlabGeo, matTop));

        const rRimOut = L.topHalfW + 0.004 * S;
        const rimGeo = makeLatheProfile([
            [rSlab * 0.98, L.underTopY + 0.006 * S],
            [rRimOut, L.underTopY + 0.010 * S],
            [rRimOut, L.tableH - 0.010 * S],
            [rSlab * 0.98, L.tableH - 0.006 * S],
            [rSlab * 0.98, L.underTopY + 0.006 * S]
        ], 28);
        const rimMesh = markNamedPart(makeMesh('table_top_brass_rim', rimGeo, matBrass));
        animGroup.add(topMesh, rimMesh);

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const rivet = makeMesh(`table_rim_rivet_${i}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * rRimOut, L.underTopY + L.topThick * 0.5, Math.sin(ang) * rRimOut);
            animGroup.add(rivet);
        }
    } else {
        topMesh = markNamedPart(makeMesh(
            'table_top_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableW, 0.018 * S, 2, L.smoothness)),
            matTop
        ));
        topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);

        const rimMesh = markNamedPart(makeMesh(
            'table_top_brass_rim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, L.topThick * 0.66, L.tableW + 0.014 * S, 0.020 * S, 2, L.smoothness)),
            matBrass
        ));
        rimMesh.position.set(0, L.tableH - L.topThick * 0.52, 0);
        animGroup.add(topMesh, rimMesh);

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.topThick * 0.78, 0.042 * S, 0.008 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const corner = makeMesh(`table_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
                corner.position.set(sx * (L.topHalfW - 0.012 * S), L.tableH - L.topThick * 0.52, sz * (L.topHalfW - 0.012 * S));
                animGroup.add(corner);
            }
        }
    }

    // 7. Cozy Bistro Tabletop Vignette (Cordless brass lamp, double-sided menu tent, espresso cup, sugar jar)
    if (hasTabletopProps) {
        // 7a. Cordless Brass Mushroom Cafe Lamp (rear-left)
        const lampX = -L.topHalfW * 0.34;
        const lampZ = -L.topHalfW * 0.25;
        const lampBaseGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.050 * S, 0.012 * S],
            [0.030 * S, 0.026 * S],
            [0, 0.028 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('bistro_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.tableH - 0.002 * S, lampZ);

        const lampStemGeo = makeLatheProfile([
            [0, 0.022 * S],
            [0.011 * S, 0.022 * S],
            [0.0085 * S, 0.165 * S],
            [0, 0.165 * S]
        ], 10);
        const lampStem = makeMesh('bistro_lamp_stem', lampStemGeo, matBrass);
        lampStem.position.set(lampX, L.tableH, lampZ);

        const diffuserGeo = makeLatheProfile([
            [0, 0.125 * S],
            [0.024 * S, 0.128 * S],
            [0.036 * S, 0.150 * S],
            [0.032 * S, 0.178 * S],
            [0, 0.184 * S]
        ], 14);
        const lampDiffuser = makeMesh('bistro_lamp_diffuser', diffuserGeo, matLampGlow, false);
        lampDiffuser.position.set(lampX, L.tableH, lampZ);

        const shadeGeo = makeLatheProfile([
            [0, 0.188 * S],
            [0.072 * S, 0.162 * S],
            [0.080 * S, 0.168 * S],
            [0.070 * S, 0.205 * S],
            [0.038 * S, 0.232 * S],
            [0.012 * S, 0.240 * S],
            [0.010 * S, 0.252 * S],
            [0, 0.254 * S]
        ], 18);
        const lampShade = markNamedPart(makeMesh('bistro_lamp_shade', shadeGeo, matBrass));
        lampShade.position.set(lampX, L.tableH, lampZ);
        animGroup.add(lampBase, lampStem, lampDiffuser, lampShade);

        // 7b. Double-Sided Cafe Menu Tent with Canvas Decals (rear-right)
        const menuX = L.topHalfW * 0.34;
        const menuZ = -L.topHalfW * 0.22;
        const menuRotY = -0.36;
        const menuBase = makeMesh(
            'bistro_menu_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.5)),
            matWoodTrim
        );
        menuBase.position.set(menuX, L.tableH + 0.008 * S, menuZ);
        menuBase.rotation.y = menuRotY;

        const menuBoard = markNamedPart(makeMesh(
            'bistro_menu_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.144 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
            matWoodTrim
        ));
        menuBoard.position.set(menuX, L.tableH + 0.082 * S, menuZ);
        menuBoard.rotation.set(-0.08, menuRotY, 0);
        animGroup.add(menuBase, menuBoard);

        mountSurfaceDecal('bistro_menu_decal_front', menuBoard, matMenuDecal, [0.088 * S, 0.124 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('bistro_menu_decal_back', menuBoard, matMenuDecal, [0.088 * S, 0.124 * S], {
            face: '-z', surfaceOffset: 0.0045
        });

        // 7c. Ceramic Espresso Cup, Saucer & Coaster (front-right)
        const cupX = L.topHalfW * 0.22;
        const cupZ = L.topHalfW * 0.28;
        const coasterGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.056 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 16);
        const coasterMesh = makeMesh('bistro_coaster', coasterGeo, matWoodTrim);
        coasterMesh.position.set(cupX, L.tableH - 0.001 * S, cupZ);

        const saucerGeo = makeLatheProfile([
            [0, 0.005 * S],
            [0.028 * S, 0.005 * S],
            [0.050 * S, 0.014 * S],
            [0.048 * S, 0.018 * S],
            [0.024 * S, 0.011 * S],
            [0, 0.011 * S]
        ], 16);
        const saucerMesh = makeMesh('bistro_espresso_saucer', saucerGeo, matCeramic);
        saucerMesh.position.set(cupX, L.tableH, cupZ);

        const cupGeo = makeLatheProfile([
            [0, 0.011 * S],
            [0.022 * S, 0.011 * S],
            [0.032 * S, 0.036 * S],
            [0.034 * S, 0.068 * S],
            [0.029 * S, 0.070 * S],
            [0.027 * S, 0.052 * S],
            [0, 0.052 * S]
        ], 16);
        const cupMesh = markNamedPart(makeMesh('bistro_espresso_cup', cupGeo, matCeramic));
        cupMesh.position.set(cupX, L.tableH, cupZ);

        const coffeeGeo = makeLatheProfile([
            [0, 0.054 * S],
            [0.027 * S, 0.054 * S],
            [0.026 * S, 0.061 * S],
            [0, 0.062 * S]
        ], 14);
        const coffeeMesh = makeMesh('bistro_espresso_crema', coffeeGeo, matCoffee);
        coffeeMesh.position.set(cupX, L.tableH, cupZ);

        const handlePts = [
            [cupX + 0.028 * S, L.tableH + 0.058 * S, cupZ],
            [cupX + 0.046 * S, L.tableH + 0.054 * S, cupZ],
            [cupX + 0.046 * S, L.tableH + 0.030 * S, cupZ],
            [cupX + 0.026 * S, L.tableH + 0.024 * S, cupZ]
        ];
        const handleMesh = makeMesh('bistro_espresso_handle', makeTaperedTube(handlePts, 0.0045 * S, 8, 6), matCeramic);
        animGroup.add(coasterMesh, saucerMesh, cupMesh, coffeeMesh, handleMesh);

        // 7d. Glass Sugar Dispenser with Brass Lid (front-left)
        const jarX = -L.topHalfW * 0.22;
        const jarZ = L.topHalfW * 0.24;
        const jarGeo = makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.031 * S, 0.018 * S],
            [0.029 * S, 0.064 * S],
            [0.022 * S, 0.074 * S],
            [0, 0.074 * S]
        ], 14);
        const jarMesh = makeMesh('bistro_sugar_jar', jarGeo, matGlassJar);
        jarMesh.position.set(jarX, L.tableH - 0.001 * S, jarZ);

        const sugarCoreGeo = makeLatheProfile([
            [0, 0.005 * S],
            [0.024 * S, 0.005 * S],
            [0.025 * S, 0.046 * S],
            [0, 0.048 * S]
        ], 12);
        const sugarCore = makeMesh('bistro_sugar_fill', sugarCoreGeo, matCeramic);
        sugarCore.position.set(jarX, L.tableH, jarZ);

        const jarLidGeo = makeLatheProfile([
            [0, 0.070 * S],
            [0.025 * S, 0.070 * S],
            [0.026 * S, 0.082 * S],
            [0.010 * S, 0.090 * S],
            [0.008 * S, 0.098 * S],
            [0, 0.100 * S]
        ], 14);
        const jarLid = makeMesh('bistro_sugar_lid', jarLidGeo, matBrass);
        jarLid.position.set(jarX, L.tableH, jarZ);
        animGroup.add(jarMesh, sugarCore, jarLid);
    }

    // 8. Standard Ergonomic Furniture Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.topHalfW * 0.22, L.tableH, L.topHalfW * 0.28], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([topMesh], { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_table_pedestal',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.underTopY * 0.5, 0],
        radius: L.rBase * 0.95,
        height: L.underTopY,
        axis: 'y',
        layer: 'prop'
    });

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