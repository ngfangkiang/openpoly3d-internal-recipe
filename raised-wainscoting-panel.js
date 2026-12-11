// Asset: raised_wainscoting_panel | Pack: interior | OpenPoly3D V1.0 Recipe
// Description: A modular, highly detailed Victorian/Edwardian raised wainscoting wall panel.
// Designed with a bottom plinth (dado rail), a top chair rail, and multiple beveled recessed panels (bays).

export const meta = {
    id: 'raised_wainscoting_panel',
    name: 'Raised Wainscoting Panel',
    pack: 'interior',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'interior_cladding'],
    sceneTags: ['interior', 'wall', 'victorian', 'classic', 'wainscot', 'wood', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'english_oak', options: ['english_oak', 'antique_white', 'regency_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.5, step: 0.1 },
        panelThickness: { type: 'number', group: 'proportion', default: 0.08, min: 0.06, max: 0.12, step: 0.01 },
        hasBrassTrim: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'English Oak Panel', values: { colorway: 'english_oak', accentColor: '', panelHeight: 1.2, panelThickness: 0.08, hasBrassTrim: false, nightMode: false } },
        compact_min: { label: 'Low White Panel', values: { colorway: 'antique_white', accentColor: '', panelHeight: 0.9, panelThickness: 0.06, hasBrassTrim: false, nightMode: false } },
        grand_max: { label: 'Tall Teal Brass Panel', values: { colorway: 'regency_teal', accentColor: '#D4A24C', panelHeight: 1.5, panelThickness: 0.10, hasBrassTrim: true, nightMode: false } },
        night_or_state: { label: 'Ambient Lit Study Panel', values: { colorway: 'english_oak', accentColor: '#FF9E2C', panelHeight: 1.2, panelThickness: 0.08, hasBrassTrim: true, nightMode: true } },
        alt_silhouette: { label: 'Accent Gilded Wood', values: { colorway: 'english_oak', accentColor: '#FFD700', panelHeight: 1.3, panelThickness: 0.09, hasBrassTrim: true, nightMode: false } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_dungeon_arch_wall', 'stylized_treasure_chest', 'golden_web3d_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parse Knobs
    const colorway = pick(options.colorway, ['english_oak', 'antique_white', 'regency_teal'], 'english_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelHeight = clamp(options.panelHeight, 0.9, 1.5, 1.2);
    const panelThickness = clamp(options.panelThickness, 0.06, 0.12, 0.08);
    const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, panelHeight, panelThickness, hasBrassTrim, nightMode });

    // 2. Color Palettes
    const PALETTES = {
        english_oak: { wood: '#6E4726', trim: '#52341C', brass: '#D4A24C', ambient: '#FF9E2C' },
        antique_white: { wood: '#EEF5FB', trim: '#D0D9E0', brass: '#C59B27', ambient: '#FFD79E' },
        regency_teal: { wood: '#1F4E5B', trim: '#12343E', brass: '#E2C285', ambient: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.english_oak;
    const brassHex = resolveHex(accentColor, pal.brass);
    const ambientHex = resolveHex(accentColor, pal.ambient);

    // 3. Strict Layout Boundaries (Tiling Width of 2.0m)
    const L = strictLayout({
        wallW: 2.0,
        wallH: panelHeight,
        wallD: panelThickness,
        baseboardH: 0.18,
        chairRailH: 0.12,
        pillarW: 0.14,
        baysCount: 3
    });

    // 4. Materials setup
    const matWood = makeMat('mat_wainscot_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });

    const matTrim = makeMat('mat_wainscot_trim', 'wood_natural', {
        color: pal.trim,
        roughness: 0.65,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });

    const matBrass = makeMat('mat_wainscot_brass', 'metal_hardware', {
        color: brassHex,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    const matAmbient = makeMat('mat_wainscot_ambient', 'emissive_core', {
        color: ambientHex,
        roughness: 0.15,
        metalness: 0.05,
        emissive: ambientHex,
        emissiveIntensity: nightMode ? 1.2 : 0.15,
        dayEmissive: ambientHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: ambientHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.english_oak;
        const b = rHex(applied.accentColor, p.brass);
        const a = rHex(applied.accentColor, p.ambient);

        if (matByName.mat_wainscot_wood) matByName.mat_wainscot_wood.color.set(p.wood);
        if (matByName.mat_wainscot_trim) matByName.mat_wainscot_trim.color.set(p.trim);
        if (matByName.mat_wainscot_brass) matByName.mat_wainscot_brass.color.set(b);
        if (matByName.mat_wainscot_ambient) {
            matByName.mat_wainscot_ambient.color.set(a);
            setDayEmissive(matByName.mat_wainscot_ambient, a, 0.15);
            setNightEmissive(matByName.mat_wainscot_ambient, a, 1.2);
        }
    });

    // 5. Build Main Structural Geometry
    // Backboard backing sheet
    const backboardGeo = makeRoundedBox(L.wallW, L.wallH, L.wallD - 0.02, 0.006, { segments: 1, smoothness: 2.2 });
    const backboard = markNamedPart(makeMesh('wainscot_backboard', backboardGeo, matWood));
    backboard.position.set(0, L.wallH * 0.5, 0);
    animGroup.add(backboard);
    backboardGeo.dispose();

    // Baseboard (Dado bottom plinth)
    const baseboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.008, L.baseboardH, L.wallD + 0.016, 0.008, 1, 2.5));
    const baseboard = markNamedPart(makeMesh('wainscot_baseboard', baseboardGeo, matTrim));
    baseboard.position.set(0, L.baseboardH * 0.5, 0.008);
    animGroup.add(baseboard);
    baseboardGeo.dispose();

    // Chair Rail (Top molding cornice)
    const chairRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.012, L.chairRailH, L.wallD + 0.024, 0.010, 1, 2.5));
    const chairRail = markNamedPart(makeMesh('wainscot_chair_rail', chairRailGeo, matTrim));
    chairRail.position.set(0, L.wallH - L.chairRailH * 0.5, 0.012);
    animGroup.add(chairRail);
    chairRailGeo.dispose();

    // Side Framing Pillars / Mullions
    const frameHeight = L.wallH - L.baseboardH - L.chairRailH;
    const pillarGeo = makeRoundedBox(L.pillarW, frameHeight + 0.004, L.wallD + 0.008, 0.006, 1, 2.2);
    
    // Left & Right end pillars
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const endPillar = makeMesh(`wainscot_pillar_end_${tag}`, pillarGeo, matTrim);
        endPillar.position.set(sgn * (L.wallW * 0.5 - L.pillarW * 0.5), L.baseboardH + frameHeight * 0.5, 0.004);
        animGroup.add(endPillar);
    }

    // Mid pillars dividing the bays
    const innerW = L.wallW - L.pillarW * 2;
    const stepX = innerW / L.baysCount;
    const bayWidth = stepX - L.pillarW;

    for (let i = 1; i < L.baysCount; i++) {
        const posX = -innerW * 0.5 + i * stepX;
        const midPillar = makeMesh(`wainscot_pillar_mid_${i}`, pillarGeo, matTrim);
        midPillar.position.set(posX, L.baseboardH + frameHeight * 0.5, 0.004);
        animGroup.add(midPillar);
    }
    pillarGeo.dispose();

    // 6. Build Beveled Recessed Panels (Bays)
    const bayHeight = frameHeight - 0.12; // Gap from baseboard and chair rail
    const bayDepth = L.wallD - 0.01;
    // High-level recessed panels to represent the classic raised profile
    const panelBayGeo = makeRecessedPanel(bayWidth, bayHeight, bayDepth, 0.016, 0.034, 0.008);

    for (let i = 0; i < L.baysCount; i++) {
        const posX = -innerW * 0.5 + (i * stepX) + (bayWidth * 0.5);
        const bayPanel = markNamedPart(makeMesh(`wainscot_recessed_bay_${i + 1}`, panelBayGeo, matWood));
        bayPanel.position.set(posX, L.baseboardH + 0.06 + bayHeight * 0.5, 0.005);
        animGroup.add(bayPanel);

        // Optional Brass Accents inside each bay frame
        if (hasBrassTrim) {
            const trimW = bayWidth - 0.012;
            const trimH = bayHeight - 0.012;
            const brassGeo = makeRoundedBox(trimW, trimH, 0.01, 0.003, 1, 2.2);
            const brassInlay = makeMesh(`wainscot_brass_trim_${i + 1}`, brassGeo, matBrass);
            brassInlay.position.set(posX, L.baseboardH + 0.06 + bayHeight * 0.5, 0.01);
            animGroup.add(brassInlay);
            brassGeo.dispose();
        }

        // Night mode glowing accent lights under the molding top lip
        if (nightMode) {
            const glowGeo = makeRoundedBox(bayWidth - 0.04, 0.012, 0.015, 0.002, 1, 2.0);
            const panelGlow = makeMesh(`wainscot_glow_strip_${i + 1}`, glowGeo, matAmbient, false);
            panelGlow.position.set(posX, L.baseboardH + 0.04 + bayHeight - 0.01, 0.014);
            animGroup.add(panelGlow);
            glowGeo.dispose();
        }
    }
    panelBayGeo.dispose();

    // 7. Sockets and Auto Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_wainscoting_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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