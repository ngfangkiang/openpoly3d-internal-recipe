// Asset: kalimba_thumb_piano | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Artisan 17-key wooden box kalimba thumb piano on a tabletop display cradle with tuning hammer.

export const meta = {
    id: 'kalimba_thumb_piano',
    name: 'Artisan Kalimba Thumb Piano',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'tabletop_display'],
    sceneTags: ['kalimba', 'thumb_piano', 'music', 'instrument', 'wood', 'artisan', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'koa_mahogany', options: ['koa_mahogany', 'walnut_brass', 'maple_acrylic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.04 },
        tineCount: { type: 'number', group: 'structure', default: 17, min: 9, max: 17, step: 4 },
        hasStandAndHammer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Koa 17-Key Showcase', values: { colorway: 'koa_mahogany', accentColor: '', bodyDepth: 0.22, tineCount: 17, hasStandAndHammer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket 9-Key Maple', values: { colorway: 'maple_acrylic', accentColor: '', bodyDepth: 0.16, tineCount: 9, hasStandAndHammer: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Concert Walnut Box', values: { colorway: 'walnut_brass', accentColor: '', bodyDepth: 0.28, tineCount: 17, hasStandAndHammer: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Studio Piezo Glow', values: { colorway: 'koa_mahogany', accentColor: '#FF9E2C', bodyDepth: 0.22, tineCount: 13, hasStandAndHammer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Dock 13-Key', values: { colorway: 'walnut_brass', accentColor: '#00E5FF', bodyDepth: 0.24, tineCount: 13, hasStandAndHammer: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_ukulele_showcase', 'wooden_metronome_prop', 'studio_condenser_mic', 'artisan_music_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['koa_mahogany', 'walnut_brass', 'maple_acrylic'], 'koa_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.16, 0.28, 0.22);
    const rawTines = clampInt(options.tineCount, 9, 17, 17);
    const tineCount = rawTines <= 10 ? 9 : rawTines <= 14 ? 13 : 17;
    const hasStandAndHammer = options.hasStandAndHammer !== undefined ? Boolean(options.hasStandAndHammer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, tineCount, hasStandAndHammer, nightMode, scale: S });

    const PALETTES = {
        koa_mahogany: {
            wood: '#9C5E36', darkWood: '#5A341C', steel: '#C8D3DE', brass: '#D4A24C',
            plinth: '#292D36', leather: '#C93B4B', glow: '#FF9E2C'
        },
        walnut_brass: {
            wood: '#6E4726', darkWood: '#3D2514', steel: '#BCC7D4', brass: '#E0B158',
            plinth: '#23262E', leather: '#3B8C5A', glow: '#FF9E2C'
        },
        maple_acrylic: {
            wood: '#D8B589', darkWood: '#8A5E3B', steel: '#D0DCE6', brass: '#B8C4D0',
            plinth: '#2B333E', leather: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.koa_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        tineCount,
        plinthW: (hasStandAndHammer ? 0.86 : 0.72) * S,
        plinthH: 0.10 * S,
        plinthD: (hasStandAndHammer ? 0.64 : 0.44) * S,
        footH: 0.022 * S,
        bodyTopW: 0.54 * S,
        bodyBotW: 0.66 * S,
        bodyH: 0.84 * S,
        bodyD: bodyDepth * S,
        bodyTiltX: hasStandAndHammer ? -0.22 : -0.06,
        bodyCenterY: (hasStandAndHammer ? 0.56 : 0.53) * S,
        bodyCenterZ: (hasStandAndHammer ? -0.02 : 0.0) * S,
        rSoundhole: 0.115 * S,
        soundholeY: -0.08 * S,
        bridgeY: 0.255 * S,
        rPort: 0.044 * S,
        rScrew: 0.015 * S,
        rSaddle: 0.011 * S,
        rJack: 0.022 * S
    });

    const matWood = makeMat('mat_kalimba_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_kalimba_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matSteel = makeMat('mat_kalimba_tine_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_kalimba_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_kalimba_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_kalimba_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCavity = makeMat('mat_kalimba_cavity', 'primary_surface', {
        color: '#1C1410', roughness: 0.90, metalness: 0.0
    });
    const matGlow = makeMat('mat_kalimba_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.koa_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kalimba_wood) matByName.mat_kalimba_wood.color.set(p.wood);
        if (matByName.mat_kalimba_dark_wood) matByName.mat_kalimba_dark_wood.color.set(p.darkWood);
        if (matByName.mat_kalimba_tine_steel) matByName.mat_kalimba_tine_steel.color.set(p.steel);
        if (matByName.mat_kalimba_brass) matByName.mat_kalimba_brass.color.set(p.brass);
        if (matByName.mat_kalimba_plinth) matByName.mat_kalimba_plinth.color.set(p.plinth);
        if (matByName.mat_kalimba_leather) matByName.mat_kalimba_leather.color.set(p.leather);
        if (matByName.mat_kalimba_glow) {
            matByName.mat_kalimba_glow.color.set(g);
            setDayEmissive(matByName.mat_kalimba_glow, g, 0.22);
            setNightEmissive(matByName.mat_kalimba_glow, g, 1.45);
        }
    });

    // ---- 1. Base Display Plinth & Corner Feet ----
    const plinth = markNamedPart(makeMesh(
        'kalimba_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = L.footH + L.plinthH;
    const plinthTrim = makeMesh(
        'kalimba_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.05 * S, 0.014 * S, L.plinthD - 0.05 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    plinthTrim.position.set(0, plinthTopY + 0.004 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, L.footH], [0, L.footH]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`kalimba_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Kalimba Body Offset Group (Zeroed Root Pivot, Tilted Showcase Body) ----
    const bodyGroup = makeGroup('kalimba_body_offset');
    bodyGroup.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    bodyGroup.rotation.set(L.bodyTiltX, 0, 0);
    animGroup.add(bodyGroup);

    const halfTopW = L.bodyTopW * 0.5;
    const halfBotW = L.bodyBotW * 0.5;
    const halfH = L.bodyH * 0.5;
    const halfD = L.bodyD * 0.5;
    const boxProfile = [
        [-halfBotW, -halfH],
        [halfBotW, -halfH],
        [halfBotW * 0.98, -halfH * 0.15],
        [halfTopW * 1.03, halfH * 0.35],
        [halfTopW, halfH],
        [-halfTopW, halfH],
        [-halfTopW * 1.03, halfH * 0.35],
        [-halfBotW * 0.98, -halfH * 0.15]
    ];
    const soundbox = markNamedPart(makeMesh(
        'kalimba_soundbox',
        bakeConvexEdgeHighlight(makeBeveledExtrude(boxProfile, L.bodyD - 0.036 * S, 0.018 * S, {
            axis: 'z', cornerRadius: 0.055 * S, cornerSegments: 4, bevelSegments: 3
        })),
        matWood
    ));
    bodyGroup.add(soundbox);

    // Ergonomic left/right thumb-rest bevel inlays
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripInlay = makeMesh(
            `kalimba_grip_inlay_${tag}`,
            makeRoundedBox(0.032 * S, L.bodyH * 0.44, L.bodyD * 0.68, 0.012 * S, 2, 2.4),
            matDarkWood
        );
        gripInlay.position.set(sx * (halfBotW * 0.965), -0.05 * S, 0);
        gripInlay.rotation.z = sx * 0.08;
        bodyGroup.add(gripInlay);
    }

    // ---- 3. Front Soundhole, Rosette & Piezo Core Pivot ----
    const frontZ = halfD;
    const holeCupGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rSoundhole * 0.94, -0.028 * S],
        [L.rSoundhole * 0.96, 0.003 * S],
        [0, 0.003 * S]
    ], 20);
    const holeCup = markNamedPart(makeMesh('kalimba_soundhole_cavity', holeCupGeo, matCavity));
    holeCup.rotation.x = Math.PI * 0.5;
    holeCup.position.set(0, L.soundholeY, frontZ);
    bodyGroup.add(holeCup);
    holeCupGeo.dispose();

    const rosetteRimGeo = makeLatheProfile([
        [L.rSoundhole * 0.92, -0.006 * S],
        [L.rSoundhole * 1.24, -0.006 * S],
        [L.rSoundhole * 1.22, 0.007 * S],
        [L.rSoundhole * 1.02, 0.009 * S],
        [L.rSoundhole * 0.92, 0.006 * S],
        [L.rSoundhole * 0.92, -0.006 * S]
    ], 24);
    const rosetteRim = markNamedPart(makeMesh('kalimba_rosette_rim', rosetteRimGeo, matBrass));
    rosetteRim.rotation.x = Math.PI * 0.5;
    rosetteRim.position.set(0, L.soundholeY, frontZ + 0.002 * S);
    bodyGroup.add(rosetteRim);
    rosetteRimGeo.dispose();

    const matRosetteDecal = makeCanvasDecal('mat_kalimba_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#18110D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E6CC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARTISAN', cx, cy - 28, w * 0.62);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(`${tineCount}-KEY · C`, cx, cy + 16, w * 0.58);
        ctx2d.fillStyle = '#D4C2A8';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('SOLID WOOD', cx, cy + 52, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.55 });

    const soundholeLabel = mountSurfaceDecal('kalimba_soundhole_label', holeCup, matRosetteDecal, [L.rSoundhole * 1.62, L.rSoundhole * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });
    if (soundholeLabel) soundholeLabel.position.set(0, L.soundholeY, frontZ + 0.007 * S);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyGroup, [0, L.soundholeY, frontZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const piezoRingGeo = new THREE.TorusGeometry(L.rSoundhole * 0.96, 0.008 * S, 8, 24);
    const piezoRing = makeMesh('kalimba_piezo_glow_ring', piezoRingGeo, matGlow, false);
    corePivot.add(piezoRing);
    piezoRingGeo.dispose();

    // ---- 4. Bridge, Saddle, Pressure Z-Bar & Fastening Screws ----
    const bridgeW = L.bodyTopW * 0.84;
    const backrest = markNamedPart(makeMesh(
        'kalimba_bridge_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.5)),
        matDarkWood
    ));
    backrest.position.set(0, L.bridgeY + 0.072 * S, frontZ + 0.016 * S);
    bodyGroup.add(backrest);

    const saddleGeo = makeLatheProfile([
        [0, -bridgeW * 0.48],
        [L.rSaddle, -bridgeW * 0.48],
        [L.rSaddle, bridgeW * 0.48],
        [0, bridgeW * 0.48]
    ], 12);
    const saddleBar = makeMesh('kalimba_saddle_rod', saddleGeo, matSteel);
    saddleBar.rotation.z = Math.PI * 0.5;
    saddleBar.position.set(0, L.bridgeY + 0.042 * S, frontZ + 0.032 * S);
    bodyGroup.add(saddleBar);
    saddleGeo.dispose();

    const pressureBar = markNamedPart(makeMesh(
        'kalimba_pressure_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.98, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    pressureBar.position.set(0, L.bridgeY, frontZ + 0.034 * S);
    bodyGroup.add(pressureBar);

    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.014 * S], [L.rScrew * 0.72, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (let i = 0; i < 5; i++) {
        const u = (i / 4) - 0.5;
        const screw = makeMesh(`kalimba_bridge_screw_${i + 1}`, screwGeo, matSteel);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(u * (bridgeW * 0.82), L.bridgeY, frontZ + 0.048 * S);
        bodyGroup.add(screw);
    }
    screwGeo.dispose();

    const lowerBolster = markNamedPart(makeMesh(
        'kalimba_lower_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.96, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.5)),
        matDarkWood
    ));
    lowerBolster.position.set(0, L.bridgeY - 0.056 * S, frontZ + 0.020 * S);
    bodyGroup.add(lowerBolster);

    const fretGeo = makeLatheProfile([
        [0, -bridgeW * 0.46],
        [L.rSaddle * 0.85, -bridgeW * 0.46],
        [L.rSaddle * 0.85, bridgeW * 0.46],
        [0, bridgeW * 0.46]
    ], 10);
    const fretWire = makeMesh('kalimba_fret_wire', fretGeo, matBrass);
    fretWire.rotation.z = Math.PI * 0.5;
    fretWire.position.set(0, L.bridgeY - 0.056 * S, frontZ + 0.044 * S);
    bodyGroup.add(fretWire);
    fretGeo.dispose();

    // ---- 5. Spring-Steel Tines (Authentic V-Graduated Lengths + Ergonomic Curved Tips) ----
    const tineSpanW = bridgeW * 0.86;
    const tineStepX = tineSpanW / Math.max(1, tineCount - 1);
    const tineHalfW = Math.min(tineStepX * 0.34, 0.0135 * S);
    const midIdx = (tineCount - 1) * 0.5;
    const tineTopY = L.bridgeY + 0.072 * S;
    const tineBaseZ = frontZ + 0.046 * S;

    for (let i = 0; i < tineCount; i++) {
        const rank = Math.abs(i - midIdx);
        const normRank = midIdx > 0 ? rank / midIdx : 0;
        const tx = (i - midIdx) * tineStepX;
        const lenDown = (0.48 - normRank * 0.25) * S;
        const tipY = L.bridgeY - 0.056 * S - lenDown;
        const tipLiftZ = 0.024 * S + (1 - normRank) * 0.012 * S;

        const pts = [
            [tx, tineTopY, tineBaseZ - 0.008 * S],
            [tx, L.bridgeY, tineBaseZ - 0.006 * S],
            [tx, L.bridgeY - 0.056 * S, tineBaseZ + 0.004 * S],
            [tx, tipY + 0.055 * S, tineBaseZ + 0.009 * S],
            [tx, tipY, tineBaseZ + tipLiftZ]
        ];
        const tineGeo = makeTaperedTube(pts, tineHalfW, 6, 4, {
            profile: 'rect', aspect: 0.28, normalHint: [0, 0, 1], widthHint: [1, 0, 0]
        });
        const tineMesh = makeMesh(`kalimba_tine_${i + 1}`, tineGeo, matSteel);
        bodyGroup.add(tineMesh);

        if (i === Math.floor(midIdx) || Math.round(rank) % 3 === 0) {
            const tabH = 0.052 * S;
            const tabMesh = makeMesh(
                `kalimba_tine_marker_${i + 1}`,
                makeRoundedBox(tineHalfW * 1.85, tabH, 0.004 * S, 0.0015 * S, 1, 2.5),
                matLeather
            );
            tabMesh.position.set(tx, L.bridgeY - 0.125 * S, tineBaseZ + 0.009 * S);
            bodyGroup.add(tabMesh);
        }
    }

    // ---- 6. Back 3/4 Acoustic Detail (Vibrato Ports, Recessed Panel, Serial Badge & Endpin Jack) ----
    const rearZ = -halfD;
    const rearRecess = markNamedPart(makeMesh(
        'kalimba_rear_panel',
        makeRecessedPanel(L.bodyTopW * 0.78, L.bodyH * 0.78, 0.026 * S, 0.036 * S, 0.014 * S, 0.006 * S),
        matDarkWood
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, 0, rearZ + 0.006 * S);
    bodyGroup.add(rearRecess);

    const portRimGeo = makeLatheProfile([
        [L.rPort * 0.86, -0.014 * S],
        [L.rPort * 1.18, -0.014 * S],
        [L.rPort * 1.15, 0.007 * S],
        [L.rPort * 0.88, 0.007 * S],
        [L.rPort * 0.86, -0.014 * S]
    ], 16);
    const portCupGeo = makeLatheProfile([[0, -0.018 * S], [L.rPort * 0.88, -0.018 * S], [L.rPort * 0.88, 0.002 * S], [0, 0.002 * S]], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * 0.125 * S;
        const py = 0.14 * S;
        const rim = makeMesh(`kalimba_vibrato_rim_${tag}`, portRimGeo, matBrass);
        rim.rotation.x = -Math.PI * 0.5;
        rim.position.set(px, py, rearZ - 0.002 * S);
        const cup = makeMesh(`kalimba_vibrato_cup_${tag}`, portCupGeo, matCavity);
        cup.rotation.x = -Math.PI * 0.5;
        cup.position.set(px, py, rearZ - 0.001 * S);
        bodyGroup.add(rim, cup);
    }
    portRimGeo.dispose();
    portCupGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`kalimba_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.bodyTopW * 0.34), sy * (L.bodyH * 0.34), rearZ - 0.004 * S);
            bodyGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const rearPlate = makeMesh('kalimba_rear_serial_plate', makeRoundedBox(0.22 * S, 0.088 * S, 0.014 * S, 0.005 * S, 2, 2.5), matBrass);
    rearPlate.position.set(0, -0.16 * S, rearZ - 0.008 * S);
    bodyGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_kalimba_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1813';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F5E6CC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANDCRAFTED ACOUSTIC', w * 0.5, h * 0.38, w * 0.84);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SER. NO. OP3D-017', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 384, height: 144, roughness: 0.42 });
    mountSurfaceDecal('kalimba_rear_serial_face', rearPlate, matRearDecal, [0.19 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    // Bottom 1/4" Brass Endpin Pickup Jack + Piezo Status LED
    const jackGeo = makeLatheProfile([
        [0, 0], [L.rJack, 0], [L.rJack, 0.016 * S], [L.rJack * 0.75, 0.018 * S],
        [L.rJack * 0.75, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const endpinJack = markNamedPart(makeMesh('kalimba_pickup_jack', jackGeo, matBrass));
    endpinJack.rotation.x = Math.PI;
    endpinJack.position.set(0, -halfH + 0.008 * S, 0);
    bodyGroup.add(endpinJack);
    jackGeo.dispose();

    const jackLed = makeMesh('kalimba_jack_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    jackLed.position.set(0.055 * S, -halfH + 0.004 * S, 0.02 * S);
    bodyGroup.add(jackLed);

    // ---- 7. Cradle Stand, Tuning Hammer & Front Spec Plaque (or Minimal Dock) ----
    if (hasStandAndHammer) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * 0.19 * S;
            const cradlePost = makeMesh(
                `kalimba_cradle_base_${tag}`,
                makeRoundedBox(0.055 * S, 0.065 * S, 0.34 * S, 0.014 * S, 2, 2.4),
                matDarkWood
            );
            cradlePost.position.set(cx, plinthTopY + 0.030 * S, -0.02 * S);
            animGroup.add(cradlePost);

            const frontLip = makeMesh(
                `kalimba_cradle_lip_${tag}`,
                makeRoundedBox(0.052 * S, 0.095 * S, 0.052 * S, 0.012 * S, 2, 2.4),
                matLeather
            );
            frontLip.position.set(cx, plinthTopY + 0.068 * S, 0.135 * S);
            animGroup.add(frontLip);

            makeStrutBetween(
                `kalimba_easel_arm_${tag}`,
                [cx, plinthTopY + 0.04 * S, -0.17 * S],
                [cx, L.bodyCenterY + 0.12 * S, -0.14 * S],
                0.020 * S,
                matDarkWood,
                { parent: animGroup, embed: 0.020 * S }
            );
            makeStrutBetween(
                `kalimba_easel_brace_${tag}`,
                [cx, plinthTopY + 0.04 * S, 0.08 * S],
                [cx, L.bodyCenterY - 0.10 * S, -0.11 * S],
                0.016 * S,
                matBrass,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        // Miniature Artisan Tuning Hammer resting on plinth front-right
        const hammerGroup = makeGroup('kalimba_tuning_hammer');
        hammerGroup.position.set(0.24 * S, plinthTopY + 0.028 * S, 0.21 * S);
        hammerGroup.rotation.set(0, -0.32, 0);
        animGroup.add(hammerGroup);

        const handleGeo = makeLatheProfile([
            [0, -0.11 * S], [0.015 * S, -0.11 * S], [0.018 * S, -0.04 * S],
            [0.012 * S, 0.08 * S], [0.014 * S, 0.12 * S], [0, 0.12 * S]
        ], 10);
        const hammerHandle = markNamedPart(makeMesh('kalimba_hammer_handle', handleGeo, matWood));
        hammerHandle.rotation.z = Math.PI * 0.5;
        hammerGroup.add(hammerHandle);
        handleGeo.dispose();

        const hammerHead = markNamedPart(makeMesh(
            'kalimba_hammer_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.115 * S, 0.008 * S, 2, 2.5)),
            matSteel
        ));
        hammerHead.position.set(-0.105 * S, 0.004 * S, 0);
        const hammerCollar = makeMesh(
            'kalimba_hammer_collar',
            makeRoundedBox(0.028 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        hammerCollar.position.set(-0.082 * S, 0, 0);
        hammerGroup.add(hammerHead, hammerCollar);

        // Front Brass Spec Plaque mounted cleanly onto plinth +Z face
        const plaqueBezel = markNamedPart(makeMesh(
            'kalimba_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [-0.14 * S, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_kalimba_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#15181F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`KALIMBA · ${tineCount}-KEY`, w * 0.5, h * 0.36, w * 0.86);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('C-MAJOR ACOUSTIC SERIES', w * 0.5, h * 0.72, w * 0.84);
        }, {
            width: 512, height: 128,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('kalimba_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        // Minimal acoustic dock cradle directly on plinth
        const dockPad = markNamedPart(makeMesh(
            'kalimba_minimal_dock',
            makeRoundedBox(L.bodyBotW * 0.82, 0.068 * S, L.bodyD + 0.07 * S, 0.018 * S, 2, 2.5),
            matDarkWood
        ));
        dockPad.position.set(0, plinthTopY + 0.032 * S, 0);
        animGroup.add(dockPad);
    }

    // ---- 8. Sockets & Physics Collider ----
    addSocket('label_anchor', animGroup, [0, L.bodyCenterY + halfH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_kalimba_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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