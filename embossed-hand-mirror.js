// Asset: embossed_hand_mirror | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Royal gilded embossed hand mirror with oval beveled glass, domed filigree backplate, sculpted baluster handle, optional crown crest & velvet vanity stand.
export const meta = {
    id: 'embossed_hand_mirror',
    name: 'Embossed Hand Mirror',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'table', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'vanity_mirror', 'collectible_product'],
    sceneTags: ['mirror', 'vanity', 'embossed', 'royal', 'gilded', 'product', 'showcase', 'vintage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'antique_gold', options: ['antique_gold', 'rose_brass', 'silver_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mirrorWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.58, step: 0.03 },
        hasVanityStand: { type: 'boolean', group: 'structure', default: true },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Antique Gold Vanity Mirror',
            values: { colorway: 'antique_gold', accentColor: '', mirrorWidth: 0.48, hasVanityStand: true, hasCrownCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Silver Handheld',
            values: { colorway: 'silver_ivory', accentColor: '', mirrorWidth: 0.40, hasVanityStand: false, hasCrownCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Heirloom',
            values: { colorway: 'antique_gold', accentColor: '', mirrorWidth: 0.58, hasVanityStand: true, hasCrownCrest: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Silver Showcase',
            values: { colorway: 'silver_ivory', accentColor: '#00E5FF', mirrorWidth: 0.48, hasVanityStand: true, hasCrownCrest: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rose Brass Standing Mirror',
            values: { colorway: 'rose_brass', accentColor: '#FF3B6B', mirrorWidth: 0.52, hasVanityStand: false, hasCrownCrest: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['perfume_atomizer_bottle', 'velvet_jewelry_box', 'brass_vanity_comb', 'pearl_hairpin_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['antique_gold', 'rose_brass', 'silver_ivory'], 'antique_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mirrorWidth = clamp(options.mirrorWidth, 0.40, 0.58, 0.48);
    const hasVanityStand = options.hasVanityStand !== undefined ? Boolean(options.hasVanityStand) : true;
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mirrorWidth, hasVanityStand, hasCrownCrest, nightMode, scale: S });

    const PALETTES = {
        antique_gold: { brass: '#D4A24C', brassDark: '#8F6829', enamel: '#F4ECE0', velvet: '#6B2438', plinth: '#5C3B24', glass: '#DCEBF5', glow: '#FF9E2C' },
        rose_brass: { brass: '#D68C72', brassDark: '#8F5340', enamel: '#FAF0EA', velvet: '#8C3B54', plinth: '#3E2822', glass: '#E5ECF5', glow: '#FF3B6B' },
        silver_ivory: { brass: '#C4CED8', brassDark: '#6C7886', enamel: '#EEF3F8', velvet: '#243656', plinth: '#3B424E', glass: '#D9EEFA', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.antique_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const mirrorW = mirrorWidth * S;
    const mirrorH = mirrorWidth * 1.24 * S;
    const frameD = 0.064 * S;
    const handleLen = 0.36 * S;
    const plinthH = hasVanityStand ? 0.13 * S : 0;
    const plinthW = mirrorW * 1.24;
    const plinthD = 0.36 * S;
    const pommelFootH = 0.056 * S;
    const handleBotY = hasVanityStand ? (plinthH + 0.042 * S) : pommelFootH;
    const handleTopY = handleBotY + handleLen;
    const mirrorCenterY = handleTopY + mirrorH * 0.455;

    const L = strictLayout({
        S, mirrorW, mirrorH, frameD, handleLen,
        plinthH, plinthW, plinthD, pommelFootH,
        handleBotY, handleTopY, mirrorCenterY,
        rMirrorX: mirrorW * 0.5,
        rMirrorY: mirrorH * 0.5,
        rGlassX: mirrorW * 0.375,
        rGlassY: mirrorH * 0.385,
        rFoot: 0.108 * S
    });

    const matBrass = makeMat('mat_mirror_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBrassDark = makeMat('mat_mirror_brass_dark', 'secondary_trim', {
        color: pal.brassDark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matEnamel = makeMat('mat_mirror_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_mirror_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.48, hdrMetalness: 0.92, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.04
    });
    const matGem = makeMat('mat_mirror_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.antique_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.brass);
        if (matByName.mat_mirror_brass_dark) matByName.mat_mirror_brass_dark.color.set(p.brassDark);
        if (matByName.mat_mirror_enamel) matByName.mat_mirror_enamel.color.set(p.enamel);
        if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
        if (matByName.mat_mirror_plinth) matByName.mat_mirror_plinth.color.set(p.plinth);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
        if (matByName.mat_mirror_gem) {
            matByName.mat_mirror_gem.color.set(g);
            setDayEmissive(matByName.mat_mirror_gem, g, 0.25);
            setNightEmissive(matByName.mat_mirror_gem, g, 1.45);
        }
    });

    const makeOvalPts = (rx, ry, segs = 28) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
        }
        return pts;
    };

    const ovalSegs = lodSeg(30, 18);

    // 1. Primary Oval Frame, Inner Stepped Bezel & Silvered Mirror Glass
    const outerFrameGeo = makeBeveledExtrude(makeOvalPts(L.rMirrorX, L.rMirrorY, ovalSegs), L.frameD, 0.015 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const outerFrame = markNamedPart(makeMesh('mirror_frame_outer', outerFrameGeo, matBrass));
    outerFrame.position.set(0, L.mirrorCenterY, 0);
    animGroup.add(outerFrame);

    const innerBezelGeo = makeBeveledExtrude(makeOvalPts(L.rMirrorX * 0.87, L.rMirrorY * 0.88, ovalSegs), 0.022 * S, 0.006 * S, {
        axis: 'z', bevelSegments: 2, holes: [makeOvalPts(L.rGlassX * 0.99, L.rGlassY * 0.99, ovalSegs)]
    });
    const innerBezel = markNamedPart(makeMesh('mirror_bezel_inner', innerBezelGeo, matBrassDark));
    innerBezel.position.set(0, L.mirrorCenterY, L.frameD * 0.5 + 0.004 * S);
    animGroup.add(innerBezel);

    const glassGeo = makeBeveledExtrude(makeOvalPts(L.rGlassX, L.rGlassY, ovalSegs), 0.016 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    });
    const glassPane = markNamedPart(makeMesh('mirror_glass_pane', glassGeo, matGlass));
    glassPane.position.set(0, L.mirrorCenterY, L.frameD * 0.5 - 0.001 * S);
    animGroup.add(glassPane);

    const matGlassSheen = makeCanvasDecal('mat_mirror_sheen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.26, 'rgba(255,255,255,0.42)');
        grad.addColorStop(0.36, 'rgba(255,255,255,0.08)');
        grad.addColorStop(0.46, 'rgba(255,255,255,0.28)');
        grad.addColorStop(0.56, 'rgba(255,255,255,0.0)');
        grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.43, h * 0.43, 0, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.06, metalness: 0.15 });
    mountSurfaceDecal('mirror_glass_sheen', glassPane, matGlassSheen, [L.rGlassX * 1.72, L.rGlassY * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted Rim Rope Trim & 12 Front Embossed Bezel Cabochons
    const rimPts = [];
    for (let i = 0; i < ovalSegs; i++) {
        const a = (i / ovalSegs) * Math.PI * 2;
        rimPts.push([Math.cos(a) * (L.rMirrorX + 0.006 * S), L.mirrorCenterY + Math.sin(a) * (L.rMirrorY + 0.006 * S), 0]);
    }
    const rimTrim = makeMesh('mirror_rim_trim', makeTaperedTube(rimPts, 0.015 * S, ovalSegs, 8, { closed: true }), matBrassDark);
    animGroup.add(rimTrim);

    const beadGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const bx = Math.cos(a) * (L.rMirrorX * 0.91);
        const by = L.mirrorCenterY + Math.sin(a) * (L.rMirrorY * 0.91);
        const bead = makeMesh(`mirror_front_bead_${i}`, beadGeo, i % 3 === 0 ? matBrass : matBrassDark);
        bead.scale.set(1.0, 1.0, 0.72);
        bead.position.set(bx, by, L.frameD * 0.5 + 0.008 * S);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 3. Domed Embossed Backplate, Relief Rope Ring, Cardinal Ribs & Filigree Medallion (Back 3/4 Hero)
    const domeProfile = [
        [0, 0], [1.0, 0], [0.96, 0.25], [0.84, 0.56], [0.62, 0.82], [0.32, 0.96], [0, 1.0]
    ];
    const domeDepth = 0.048 * S;
    const backDomeGeo = makeLatheProfile(domeProfile, ovalSegs, [L.rMirrorX * 0.88, domeDepth, L.rMirrorY * 0.88]);
    const backDome = markNamedPart(makeMesh('mirror_back_dome', backDomeGeo, matBrass));
    backDome.rotation.x = -Math.PI * 0.5;
    backDome.position.set(0, L.mirrorCenterY, -L.frameD * 0.5 + 0.010 * S);
    animGroup.add(backDome);

    const backRingPts = [];
    for (let i = 0; i < ovalSegs; i++) {
        const a = (i / ovalSegs) * Math.PI * 2;
        backRingPts.push([
            Math.cos(a) * (L.rMirrorX * 0.74),
            L.mirrorCenterY + Math.sin(a) * (L.rMirrorY * 0.74),
            -L.frameD * 0.5 - 0.018 * S
        ]);
    }
    const backRopeRing = makeMesh('mirror_back_rope_ring', makeTaperedTube(backRingPts, 0.013 * S, ovalSegs, 8, { closed: true }), matBrassDark);
    animGroup.add(backRopeRing);

    const ribDirs = [
        [0, 1, L.rMirrorY * 0.76],
        [0, -1, L.rMirrorY * 0.76],
        [1, 0, L.rMirrorX * 0.76],
        [-1, 0, L.rMirrorX * 0.76]
    ];
    for (const [idx, [dx, dy, span]] of ribDirs.entries()) {
        const ribPts = [
            [dx * span * 0.34, L.mirrorCenterY + dy * span * 0.34, -L.frameD * 0.5 - 0.034 * S],
            [dx * span * 0.68, L.mirrorCenterY + dy * span * 0.68, -L.frameD * 0.5 - 0.025 * S],
            [dx * span * 0.98, L.mirrorCenterY + dy * span * 0.98, -L.frameD * 0.5 - 0.008 * S]
        ];
        const rib = makeMesh(`mirror_back_rib_${idx}`, makeTaperedTube(ribPts, [0.015 * S, 0.012 * S, 0.009 * S], 8, 6), matBrassDark);
        animGroup.add(rib);
    }

    const rCameoX = L.rMirrorX * 0.44;
    const rCameoY = L.rMirrorY * 0.44;
    const medallionGeo = makeBeveledExtrude(makeOvalPts(rCameoX, rCameoY, 24), 0.022 * S, 0.007 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const backMedallion = markNamedPart(makeMesh('mirror_back_medallion', medallionGeo, matEnamel));
    backMedallion.position.set(0, L.mirrorCenterY, -L.frameD * 0.5 - 0.036 * S);
    animGroup.add(backMedallion);

    const matFiligree = makeCanvasDecal('mat_mirror_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.enamel, primaryColor: pal.brassDark, accentColor: pal.brass, transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brassDark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('mirror_back_filigree_decal', backMedallion, matFiligree, [rCameoX * 1.66, rCameoY * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Sculpted Neck Collar, Shoulder Scrolls & Ergonomic Baluster Handle
    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.064 * S, 0.018 * S], [0.048 * S, 0.042 * S], [0.058 * S, 0.064 * S], [0, 0.064 * S]
    ], 16);
    const neckCollar = markNamedPart(makeMesh('mirror_neck_collar', neckCollarGeo, matBrass));
    neckCollar.position.set(0, L.handleTopY - 0.018 * S, 0);
    animGroup.add(neckCollar);

    for (const sx of [-1, 1]) {
        const scrollPts = [
            [sx * 0.032 * S, L.handleTopY + 0.006 * S, 0],
            [sx * (L.rMirrorX * 0.34), L.handleTopY + 0.022 * S, 0],
            [sx * (L.rMirrorX * 0.52), L.mirrorCenterY - L.rMirrorY * 0.78, 0]
        ];
        const scroll = makeMesh(`mirror_shoulder_scroll_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(scrollPts, [0.018 * S, 0.014 * S, 0.011 * S], 10, 8), matBrassDark);
        animGroup.add(scroll);
    }

    const hLen = L.handleLen;
    const handleProfile = [
        [0, 0], [0.040 * S, 0], [0.048 * S, hLen * 0.12], [0.034 * S, hLen * 0.32],
        [0.044 * S, hLen * 0.56], [0.030 * S, hLen * 0.84], [0.044 * S, hLen], [0, hLen]
    ];
    const handleShaft = markNamedPart(makeMesh('mirror_handle_shaft', makeLatheProfile(handleProfile, 18), matEnamel));
    handleShaft.position.set(0, L.handleBotY, 0);
    animGroup.add(handleShaft);

    const midRingGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.054 * S, 0.016 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const midRing = makeMesh('mirror_handle_ring_mid', midRingGeo, matBrass);
    midRing.position.set(0, L.handleBotY + hLen * 0.52, 0);
    animGroup.add(midRing);

    const velvetBandGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.043 * S, 0.048 * S], [0.038 * S, 0.092 * S], [0, 0.092 * S]
    ], 16);
    const velvetBand = makeMesh('mirror_handle_velvet_band', velvetBandGeo, matVelvet);
    velvetBand.position.set(0, L.handleBotY + hLen * 0.24, 0);
    animGroup.add(velvetBand);

    for (const sz of [1, -1]) {
        const spinePts = [
            [0, L.handleBotY + hLen * 0.14, sz * 0.044 * S],
            [0, L.handleBotY + hLen * 0.55, sz * 0.046 * S],
            [0, L.handleBotY + hLen * 0.94, sz * 0.036 * S]
        ];
        const spine = makeMesh(`mirror_handle_spine_${sz > 0 ? 'front' : 'back'}`, makeTaperedTube(spinePts, [0.010 * S, 0.012 * S, 0.009 * S], 10, 6), matBrass);
        animGroup.add(spine);
    }

    // 5. Pommel Base / Standing Foot & Faceted Pommel Gem
    const pommelProfile = hasVanityStand
        ? [[0, 0], [0.030 * S, 0], [0.050 * S, 0.022 * S], [0.046 * S, 0.046 * S], [0, 0.056 * S]]
        : [[0, 0], [L.rFoot, 0], [L.rFoot * 0.96, 0.018 * S], [L.rFoot * 0.72, 0.038 * S], [0.046 * S, L.pommelFootH + 0.012 * S], [0, L.pommelFootH + 0.012 * S]];
    const pommelFoot = markNamedPart(makeMesh('mirror_pommel_foot', makeLatheProfile(pommelProfile, 20), matBrassDark));
    pommelFoot.position.set(0, hasVanityStand ? (L.handleBotY - 0.034 * S) : 0, 0);
    animGroup.add(pommelFoot);

    const pommelGem = makeMesh('mirror_pommel_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGem, false);
    pommelGem.scale.set(0.85, 1.15, 0.65);
    pommelGem.position.set(0, L.handleBotY + hLen * 0.12, 0.044 * S);
    animGroup.add(pommelGem);

    // 6. Optional Ornate Filigree Crown Crest & Side Volutes (Structure Knob)
    let topY = L.mirrorCenterY + L.rMirrorY;
    if (hasCrownCrest) {
        const crownBaseY = L.mirrorCenterY + L.rMirrorY - 0.018 * S;
        const crownPeakY = L.mirrorCenterY + L.rMirrorY + 0.125 * S;
        topY = crownPeakY;

        const crownSeat = makeMesh('mirror_crown_seat', makeRoundedBox(0.11 * S, 0.042 * S, 0.054 * S, 0.014 * S, 2, roleProfile.smoothness), matBrass);
        crownSeat.position.set(0, crownBaseY + 0.012 * S, 0);
        animGroup.add(crownSeat);

        for (const sx of [-1, 1]) {
            const archPts = [
                [sx * (L.rMirrorX * 0.42), L.mirrorCenterY + L.rMirrorY * 0.88, 0],
                [sx * (L.rMirrorX * 0.24), crownPeakY - 0.015 * S, 0],
                [sx * 0.036 * S, crownPeakY, 0]
            ];
            const arch = makeMesh(`mirror_crown_arch_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(archPts, [0.016 * S, 0.014 * S, 0.010 * S], 10, 8), matBrass);
            animGroup.add(arch);

            const sidePts = [
                [sx * (L.rMirrorX - 0.008 * S), L.mirrorCenterY + L.rMirrorY * 0.34, 0],
                [sx * (L.rMirrorX + 0.042 * S), L.mirrorCenterY + L.rMirrorY * 0.08, 0],
                [sx * (L.rMirrorX + 0.034 * S), L.mirrorCenterY - L.rMirrorY * 0.16, 0],
                [sx * (L.rMirrorX - 0.008 * S), L.mirrorCenterY - L.rMirrorY * 0.36, 0]
            ];
            const sideScroll = makeMesh(`mirror_side_scroll_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(sidePts, [0.012 * S, 0.016 * S, 0.014 * S, 0.011 * S], 12, 8), matBrassDark);
            animGroup.add(sideScroll);
        }

        const crownGemY = crownBaseY + 0.072 * S;
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownGemY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
        }));
        const crownGem = makeMesh('mirror_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGem, false);
        crownGem.scale.set(0.85, 1.25, 0.75);
        const haloGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 18);
        const crownHalo = makeMesh('mirror_crown_halo', haloGeo, matBrass);
        corePivot.add(crownGem, crownHalo);
        haloGeo.dispose();
    }

    // 7. Optional Velvet-Lined Vanity Display Stand & Front Hallmark Plaque (Structure Knob)
    if (hasVanityStand) {
        const plinth = markNamedPart(makeMesh('vanity_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const velvetPad = markNamedPart(makeMesh('vanity_velvet_pad', makeRoundedBox(L.plinthW * 0.84, 0.024 * S, L.plinthD * 0.78, 0.011 * S, 2, 2.4), matVelvet));
        velvetPad.position.set(0, L.plinthH + 0.022 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.038 * S, 0.012 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`vanity_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrassDark);
                foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.056 * S, 0.044 * S], [0.062 * S, 0.056 * S], [0, 0.056 * S]
        ], 18);
        const cradleCup = makeMesh('vanity_cradle_cup', cupGeo, matBrass);
        cradleCup.position.set(0, L.plinthH + 0.024 * S, 0);
        animGroup.add(cradleCup);

        for (const sx of [-1, 1]) {
            const armPts = [
                [sx * (L.plinthW * 0.34), L.plinthH + 0.016 * S, 0],
                [sx * (L.plinthW * 0.42), L.handleBotY + L.handleLen * 0.55, 0],
                [sx * (L.rMirrorX * 0.86), L.mirrorCenterY - L.rMirrorY * 0.56, 0]
            ];
            const arm = makeMesh(`vanity_support_arm_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.012 * S], 14, 8), matBrass);
            const clasp = makeMesh(`vanity_clasp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.046 * S, 0.076 * S, 0.010 * S, 2, 2.4), matBrassDark);
            clasp.position.set(sx * (L.rMirrorX * 0.85), L.mirrorCenterY - L.rMirrorY * 0.56, 0);
            clasp.rotation.z = sx * -0.45;
            animGroup.add(arm, clasp);
        }

        const plaqueBezel = markNamedPart(makeMesh('vanity_plaque_bezel', makeRoundedBox(0.28 * S, 0.076 * S, 0.034 * S, 0.010 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_vanity_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E1714';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = pal.enamel;
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ATELIER ROYAL', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '24px Georgia, serif';
            ctx2d.fillText('1892 · HAND MIRROR', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
        });
        mountSurfaceDecal('vanity_plaque_face', plaqueBezel, matPlaque, [0.236 * S, 0.054 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleBotY + L.handleLen * 0.48, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_mirror_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}