// Asset: forensic_evidence_marker | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'forensic_evidence_marker',
    name: 'Forensic Evidence Marker',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'investigative_clue'],
    sceneTags: ['forensic', 'evidence', 'marker', 'clue', 'detective', 'mystery', 'crime_scene'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        markerNumber: { type: 'select', group: 'structure', default: '1', options: ['1', '2', '3', '4', 'A'] },
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'hazard_orange', 'police_blue'] },
        hasRulerScale: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Marker 1', values: { markerNumber: '1', colorway: 'safety_yellow', hasRulerScale: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Marker 2', values: { markerNumber: '2', colorway: 'safety_yellow', hasRulerScale: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Large Marker A', values: { markerNumber: 'A', colorway: 'hazard_orange', hasRulerScale: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Night Investigation', values: { markerNumber: '3', colorway: 'safety_yellow', hasRulerScale: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blue Secure Marker 4', values: { markerNumber: '4', colorway: 'police_blue', hasRulerScale: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['detective_notebook', 'fingerprint_magnifying_glass', 'crime_scene_tape_barrier', 'classic_archived_evidence_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const markerNumber = pick(options.markerNumber, ['1', '2', '3', '4', 'A'], '1');
    const colorway = pick(options.colorway, ['safety_yellow', 'hazard_orange', 'police_blue'], 'safety_yellow');
    const hasRulerScale = options.hasRulerScale !== undefined ? Boolean(options.hasRulerScale) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ markerNumber, colorway, hasRulerScale, nightMode, scale: S });

    const PALETTES = {
        safety_yellow: { primary: '#FFD700', secondary: '#1A1A1A', text: '#000000', glow: '#FFEA00' },
        hazard_orange: { primary: '#FF6600', secondary: '#1E1E24', text: '#FFFFFF', glow: '#FF8800' },
        police_blue: { primary: '#1B365D', secondary: '#EEF0F2', text: '#FFFFFF', glow: '#00D2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;

    const L = strictLayout({
        S,
        baseW: 0.12 * S,
        baseL: 0.12 * S,
        tentH: 0.13 * S,
        plateThick: 0.008 * S,
        rCorner: 0.004 * S
    });

    // 5-Tier PBR Roughness Ladder
    const matYellowPlastic = makeMat('mat_marker_body', 'primary_surface', {
        color: pal.primary,
        roughness: 0.38,
        metalness: 0.05,
        surfaceFinish: 'satin'
    });
    const matBaseTrim = makeMat('mat_marker_base', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'rubber'
    });
    const matWhitePlinth = makeMat('mat_marker_ruler', 'stone_mineral', {
        color: '#EEF0F2',
        roughness: 0.45,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        if (matByName.mat_marker_body) {
            matByName.mat_marker_body.color.set(p.primary);
        }
        if (matByName.mat_marker_base) {
            matByName.mat_marker_base.color.set(p.secondary);
        }
    });

    // A-Frame Tent Marker Shape via 2D Extruded Bevel
    const halfW = L.baseW * 0.5;
    const halfL = L.baseL * 0.5;
    const tH = L.tentH;
    const pT = L.plateThick;

    // Outer tent path points
    const outerPoints = [
        [-halfW, 0],
        [-halfW + pT, 0],
        [0, tH - pT],
        [halfW - pT, 0],
        [halfW, 0],
        [0, tH]
    ];

    const tentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPoints, L.baseL, 0.002 * S, {
        axis: 'z',
        cornerRadius: L.rCorner,
        creaseDeg: 35,
        bevelSegments: 2,
        smoothBevel: true
    }));

    const tentMesh = makeMesh('evidence_tent_body', tentGeo, matYellowPlastic);
    // Center the extruded geometry about Z axis
    tentMesh.position.set(0, 0, -halfL);
    animGroup.add(markNamedPart(tentMesh));

    // Heavy secondary base weights to anchor the tent
    const baseBlockGeo = makeRoundedBox(L.baseW * 1.05, 0.012 * S, L.baseL * 1.05, 0.003 * S, { segments: 2 });
    const baseTrimMesh = makeMesh('evidence_base_trim', baseBlockGeo, matBaseTrim);
    baseTrimMesh.position.set(0, 0.006 * S, 0);
    animGroup.add(baseTrimMesh);
    baseBlockGeo.dispose();

    // Canvas-Decal for Marker Label (Numbering Graphic)
    const labelDecalMat = makeCanvasDecal('mat_decal_label', (ctx, w, h) => {
        // Draw background
        ctx.fillStyle = pal.primary;
        ctx.fillRect(0, 0, w, h);

        // Optional Glowing outline or lines for Night Mode
        if (nightMode) {
            ctx.strokeStyle = pal.glow;
            ctx.lineWidth = 14;
            ctx.strokeRect(7, 7, w - 14, h - 14);
        }

        // Draw crisp marker text
        ctx.fillStyle = pal.text;
        ctx.font = 'bold 120px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(markerNumber, w * 0.5, h * 0.5, w * 0.82);
    }, {
        roughness: 0.40,
        metalness: 0.02,
        dayEmissive: nightMode ? pal.glow : '#000000',
        dayEmissiveIntensity: nightMode ? 1.50 : 0.0,
        nightEmissive: nightMode ? pal.glow : '#000000',
        nightEmissiveIntensity: nightMode ? 1.80 : 0.0
    });

    // Mount decals on front and back faces of the tent body
    const faceAngle = Math.atan2(tH, halfW); // angle of the sloped faces
    const decalW = L.baseW * 0.46;
    const decalH = L.tentH * 0.54;

    // We can mount the decals on the front and back flat sloped plates
    const mountOffsetZ = halfL * 0.02;
    const mountOffsetY = tH * 0.48;

    // Front Decal
    const frontDecalHost = makeMesh('front_decal_plate', makeRoundedBox(decalW, decalH, 0.002 * S, 0.001 * S), labelDecalMat);
    frontDecalHost.position.set(0, mountOffsetY, halfL * 0.42);
    frontDecalHost.rotation.set(-faceAngle * 0.42, 0, 0);
    animGroup.add(frontDecalHost);

    // Back Decal
    const backDecalHost = makeMesh('back_decal_plate', makeRoundedBox(decalW, decalH, 0.002 * S, 0.001 * S), labelDecalMat);
    backDecalHost.position.set(0, mountOffsetY, -halfL * 0.42);
    backDecalHost.rotation.set(faceAngle * 0.42, 0, 0);
    animGroup.add(backDecalHost);

    // Optional Ruler/Scale clip detail
    if (hasRulerScale) {
        const rulerW = 0.015 * S;
        const rulerH = 0.09 * S;
        const rulerD = 0.003 * S;

        const rulerMat = makeCanvasDecal('mat_decal_ruler', (ctx, w, h) => {
            // White plinth base
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);

            // Tick lines
            ctx.fillStyle = '#000000';
            const tickCount = 10;
            for (let i = 0; i <= tickCount; i++) {
                const y = (i / tickCount) * h;
                const isMajor = i % 5 === 0;
                const tickLen = isMajor ? w * 0.45 : w * 0.25;
                ctx.fillRect(0, y - 2, tickLen, 4);
            }
        }, { roughness: 0.50, metalness: 0.05 });

        const rulerBoardGeo = makeRoundedBox(rulerW, rulerH, rulerD, 0.001 * S, { segments: 2 });
        const rulerMesh = makeMesh('forensic_ruler_scale', rulerBoardGeo, rulerMat);
        // Anchor to the side face
        rulerMesh.position.set(halfW * 0.94, tH * 0.35, 0);
        rulerMesh.rotation.set(0, 0, -faceAngle * 0.35);
        animGroup.add(rulerMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.tentH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_marker_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}