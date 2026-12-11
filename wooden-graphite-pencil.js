// Asset: wooden_graphite_pencil | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Direction: vinyl_chibi Artisan Product Showcase

export const meta = {
    id: 'wooden_graphite_pencil',
    name: 'Wooden Graphite Pencil',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'stationery_tool'],
    sceneTags: ['pencil', 'graphite', 'wood', 'stationery', 'artisan', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_amber', options: ['classic_amber', 'cedar_natural', 'drafting_cobalt', 'studio_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.78, max: 1.32, step: 0.06 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasPocketClip: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic No. 2 Showcase',
            values: { colorway: 'classic_amber', accentColor: '', barrelLength: 1.05, hasDisplayStand: true, hasPocketClip: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cedar Stub',
            values: { colorway: 'cedar_natural', accentColor: '', barrelLength: 0.78, hasDisplayStand: false, hasPocketClip: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Drafting Edition',
            values: { colorway: 'drafting_cobalt', accentColor: '', barrelLength: 1.32, hasDisplayStand: true, hasPocketClip: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Graphite',
            values: { colorway: 'studio_graphite', accentColor: '#FF9E2C', barrelLength: 1.05, hasDisplayStand: true, hasPocketClip: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clipped Desk Pencil',
            values: { colorway: 'classic_amber', accentColor: '#D4A24C', barrelLength: 1.14, hasDisplayStand: false, hasPocketClip: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brass_pencil_sharpener', 'leather_sketchbook_folio', 'wooden_drafting_ruler', 'ceramic_desk_pen_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_amber', 'cedar_natural', 'drafting_cobalt', 'studio_graphite'], 'classic_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.78, 1.32, 1.05);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasPocketClip = options.hasPocketClip !== undefined ? Boolean(options.hasPocketClip) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasDisplayStand, hasPocketClip, nightMode, scale: S });

    const PALETTES = {
        classic_amber: {
            barrel: '#E5A42B', wood: '#D8A978', brass: '#D4A24C', enamel: '#2E6F40',
            eraser: '#E88B8C', graphite: '#3A414A', plinth: '#5C3A21', velvet: '#27303B', glow: '#FF9E2C'
        },
        cedar_natural: {
            barrel: '#B57B4C', wood: '#DFB68A', brass: '#CFA052', enamel: '#8E3538',
            eraser: '#E5989B', graphite: '#363C45', plinth: '#4A311E', velvet: '#2F362E', glow: '#FF9E2C'
        },
        drafting_cobalt: {
            barrel: '#2F6FD6', wood: '#DAB082', brass: '#B8C4D0', enamel: '#1D293A',
            eraser: '#F0EDE6', graphite: '#323842', plinth: '#252B36', velvet: '#1C2430', glow: '#00E5FF'
        },
        studio_graphite: {
            barrel: '#3A414A', wood: '#D6AA7C', brass: '#D4A24C', enamel: '#C93B4B',
            eraser: '#4C525C', graphite: '#252A32', plinth: '#242830', velvet: '#1E222A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rBarrel = 0.068 * S;
    const hexFlatHalf = rBarrel * Math.cos(Math.PI / 6);
    const plinthH = 0.145 * S;
    const cradleRise = 0.145 * S;
    const pencilY = hasDisplayStand ? (plinthH + cradleRise + rBarrel * 0.94) : rBarrel;

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        barrelHalfL: barrelLength * 0.5 * S,
        rBarrel,
        hexFlatHalf,
        coneLen: 0.21 * S,
        leadLen: 0.088 * S,
        rLeadBase: 0.021 * S,
        rLeadTip: 0.005 * S,
        ferruleLen: 0.175 * S,
        rFerrule: rBarrel * 0.985,
        eraserLen: 0.115 * S,
        rEraser: rBarrel * 0.89,
        plinthW: Math.max(0.88 * S, barrelLength * 0.84 * S),
        plinthH,
        plinthD: 0.44 * S,
        cradleRise,
        pencilY,
        cradleSpanX: barrelLength * 0.30 * S
    });

    const matBarrel = makeMat('mat_pencil_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_pencil_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matEnamel = makeMat('mat_pencil_enamel', 'cloth_accent', {
        color: pal.enamel, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matEraser = makeMat('mat_pencil_eraser', 'secondary_trim', {
        color: pal.eraser, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGraphite = makeMat('mat_pencil_graphite', 'metal_hardware', {
        color: pal.graphite, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.78
    });
    const matPlinth = makeMat('mat_stand_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pencil_barrel) matByName.mat_pencil_barrel.color.set(p.barrel);
        if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.wood);
        if (matByName.mat_pencil_brass) matByName.mat_pencil_brass.color.set(p.brass);
        if (matByName.mat_pencil_enamel) matByName.mat_pencil_enamel.color.set(p.enamel);
        if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
        if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
        if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.28);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pencilY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: hasDisplayStand ? 0 : 0.008 * S, bobHz: 0.65 }
    }));

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + (i * Math.PI) / 3;
        hexPts.push([Math.cos(a) * L.rBarrel, Math.sin(a) * L.rBarrel]);
    }
    const barrelGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(hexPts, L.barrelLen, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }),
        0.10
    );
    const barrelMesh = markNamedPart(makeMesh('pencil_hex_barrel', barrelGeo, matBarrel));
    corePivot.add(barrelMesh);

    const matFrontStamp = makeCanvasDecal('mat_pencil_stamp_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F7DF9C';
        ctx2d.font = 'bold 52px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HB  ·  NO. 2  ·  ARTISAN CEDAR', w * 0.5, h * 0.5, w * 0.90);
        ctx2d.strokeStyle = '#F7DF9C';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.08, h * 0.80);
        ctx2d.lineTo(w * 0.92, h * 0.80);
        ctx2d.stroke();
    }, { width: 512, height: 96, roughness: 0.24, metalness: 0.55 });
    mountSurfaceDecal('pencil_foil_stamp_front', barrelMesh, matFrontStamp, [L.barrelLen * 0.62, L.rBarrel * 0.72], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const matBackStamp = makeCanvasDecal('mat_pencil_stamp_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2D99B';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAPHITE CORE · 2.2MM', w * 0.42, h * 0.5, w * 0.68);
        for (let b = 0; b < 10; b++) {
            const bw = b % 3 === 0 ? 7 : 3;
            ctx2d.fillRect(w * 0.78 + b * 10, h * 0.22, bw, h * 0.56);
        }
    }, { width: 512, height: 96, roughness: 0.26, metalness: 0.50 });
    mountSurfaceDecal('pencil_foil_stamp_back', barrelMesh, matBackStamp, [L.barrelLen * 0.58, L.rBarrel * 0.68], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const coneStartX = L.barrelHalfL - 0.015 * S;
    const woodConeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.91, 0],
        [L.rBarrel * 0.89, 0.014 * S],
        [L.rLeadBase * 1.02, L.coneLen],
        [0, L.coneLen]
    ], 20);
    const woodCone = markNamedPart(makeMesh('pencil_wood_cone', woodConeGeo, matWood));
    woodCone.rotation.z = -Math.PI * 0.5;
    woodCone.position.set(coneStartX, 0, 0);
    corePivot.add(woodCone);

    const scallopGeo = makeRoundedBox(0.036 * S, L.rBarrel * 0.72, 0.014 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const sc = makeMesh(`pencil_scallop_arch_${i}`, scallopGeo, matBarrel);
        sc.position.set(L.barrelHalfL + 0.006 * S, Math.sin(ang) * (L.hexFlatHalf - 0.005 * S), Math.cos(ang) * (L.hexFlatHalf - 0.005 * S));
        sc.rotation.x = -ang;
        sc.rotation.z = -0.22;
        corePivot.add(sc);
    }
    scallopGeo.dispose();

    const leadStartX = coneStartX + L.coneLen - 0.012 * S;
    const leadCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rLeadBase * 1.08, 0],
        [L.rLeadBase * 1.05, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const leadCollar = makeMesh('pencil_graphite_collar', leadCollarGeo, matGraphite);
    leadCollar.rotation.z = -Math.PI * 0.5;
    leadCollar.position.set(leadStartX - 0.004 * S, 0, 0);
    corePivot.add(leadCollar);

    const leadTipGeo = makeLatheProfile([
        [0, 0],
        [L.rLeadBase * 1.02, 0],
        [L.rLeadBase * 0.62, L.leadLen * 0.45],
        [L.rLeadTip, L.leadLen * 0.90],
        [0.002 * S, L.leadLen],
        [0, L.leadLen]
    ], 18);
    const leadTip = markNamedPart(makeMesh('pencil_graphite_tip', leadTipGeo, matGraphite));
    leadTip.rotation.z = -Math.PI * 0.5;
    leadTip.position.set(leadStartX, 0, 0);
    corePivot.add(leadTip);

    const ferruleStartX = -L.barrelHalfL + 0.020 * S;
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 0.96, 0],
        [L.rFerrule, 0.012 * S],
        [L.rFerrule, L.ferruleLen - 0.012 * S],
        [L.rFerrule * 0.96, L.ferruleLen],
        [0, L.ferruleLen]
    ], 22);
    const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule_sleeve', ferruleGeo, matBrass));
    ferruleMesh.rotation.z = Math.PI * 0.5;
    ferruleMesh.position.set(ferruleStartX, 0, 0);
    corePivot.add(ferruleMesh);

    const enamelBandGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule + 0.003 * S, 0],
        [L.rFerrule + 0.003 * S, L.ferruleLen * 0.28],
        [0, L.ferruleLen * 0.28]
    ], 22);
    const enamelBand = markNamedPart(makeMesh('pencil_ferrule_enamel_stripe', enamelBandGeo, matEnamel));
    enamelBand.rotation.z = Math.PI * 0.5;
    enamelBand.position.set(ferruleStartX - L.ferruleLen * 0.36, 0, 0);
    corePivot.add(enamelBand);

    const beadGeo = new THREE.TorusGeometry(L.rFerrule + 0.002 * S, 0.0065 * S, 8, 22);
    const beadOffsets = [0.18, 0.34, 0.66, 0.82];
    for (let i = 0; i < beadOffsets.length; i++) {
        const bead = makeMesh(`pencil_ferrule_band_${i}`, beadGeo, matBrass);
        bead.rotation.y = Math.PI * 0.5;
        bead.position.set(ferruleStartX - L.ferruleLen * beadOffsets[i], 0, 0);
        corePivot.add(bead);
    }
    beadGeo.dispose();

    const crimpGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const crimp = makeMesh(`pencil_ferrule_crimp_${i}`, crimpGeo, matBrass);
        crimp.position.set(
            ferruleStartX - L.ferruleLen * 0.10,
            Math.sin(ang) * (L.rFerrule - 0.001 * S),
            Math.cos(ang) * (L.rFerrule - 0.001 * S)
        );
        corePivot.add(crimp);
    }
    crimpGeo.dispose();

    const eraserStartX = ferruleStartX - L.ferruleLen + 0.018 * S;
    const eraserCollarGeo = new THREE.TorusGeometry(L.rEraser + 0.003 * S, 0.006 * S, 8, 20);
    const eraserCollar = makeMesh('pencil_eraser_collar', eraserCollarGeo, matBrass);
    eraserCollar.rotation.y = Math.PI * 0.5;
    eraserCollar.position.set(ferruleStartX - L.ferruleLen + 0.002 * S, 0, 0);
    corePivot.add(eraserCollar);
    eraserCollarGeo.dispose();

    const eraserGeo = makeLatheProfile([
        [0, 0],
        [L.rEraser, 0],
        [L.rEraser, L.eraserLen * 0.72],
        [L.rEraser * 0.94, L.eraserLen * 0.86],
        [L.rEraser * 0.76, L.eraserLen * 0.96],
        [L.rEraser * 0.42, L.eraserLen],
        [0, L.eraserLen]
    ], 20);
    const eraserMesh = markNamedPart(makeMesh('pencil_eraser_plug', eraserGeo, matEraser));
    eraserMesh.rotation.z = Math.PI * 0.5;
    eraserMesh.position.set(eraserStartX, 0, 0);
    corePivot.add(eraserMesh);

    if (hasPocketClip) {
        const clipCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rFerrule + 0.008 * S, 0],
            [L.rFerrule + 0.008 * S, 0.036 * S],
            [0, 0.036 * S]
        ], 20);
        const clipCollar = markNamedPart(makeMesh('pencil_clip_ring', clipCollarGeo, matBrass));
        clipCollar.rotation.z = Math.PI * 0.5;
        clipCollar.position.set(ferruleStartX - 0.012 * S, 0, 0);
        corePivot.add(clipCollar);

        const clipBaseX = ferruleStartX - 0.028 * S;
        const clipEndX = clipBaseX + L.barrelLen * 0.36;
        const clipPts = [
            [clipBaseX, L.rFerrule + 0.006 * S, 0],
            [clipBaseX + 0.028 * S, L.rBarrel + 0.034 * S, 0],
            [clipBaseX + L.barrelLen * 0.18, L.rBarrel + 0.036 * S, 0],
            [clipEndX - 0.035 * S, L.rBarrel + 0.026 * S, 0],
            [clipEndX, L.rBarrel + 0.008 * S, 0]
        ];
        const clipGeo = makeTaperedTube(clipPts, [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8, {
            profile: 'strap', aspect: 0.38, widthHint: [0, 0, 1]
        });
        const clipArm = markNamedPart(makeMesh('pencil_clip_arm', clipGeo, matBrass));
        corePivot.add(clipArm);

        const clipBall = makeMesh('pencil_clip_ball', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
        clipBall.position.set(clipEndX, L.rBarrel + 0.008 * S, 0);
        corePivot.add(clipBall);

        const gripRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.99, 0.0075 * S, 8, 18);
        for (let g = 0; g < 2; g++) {
            const gRing = makeMesh(`pencil_grip_ring_${g}`, gripRingGeo, matBrass);
            gRing.rotation.y = Math.PI * 0.5;
            gRing.position.set(L.barrelHalfL - 0.08 * S - g * 0.028 * S, 0, 0);
            corePivot.add(gRing);
        }
        gripRingGeo.dispose();
    }

    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('stand_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetTray = markNamedPart(makeMesh(
            'stand_plinth_inlay',
            makeRecessedPanel(L.plinthW * 0.86, 0.036 * S, L.plinthD * 0.72, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
            matVelvet
        ));
        velvetTray.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(velvetTray);

        const trimBar = makeMesh('stand_plinth_trim_ring', makeRoundedBox(L.plinthW + 0.010 * S, 0.018 * S, L.plinthD + 0.010 * S, 0.008 * S, 2, roleProfile.smoothness), matBrass);
        trimBar.position.set(0, L.plinthH * 0.28, 0);
        animGroup.add(trimBar);

        const ledStrip = makeMesh('stand_accent_led_bar', makeRoundedBox(L.plinthW * 0.52, 0.010 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGlow, false);
        ledStrip.position.set(0, L.plinthH * 0.80, L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(ledStrip);

        const footGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.41), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('stand_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 44px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NO. 2 · HB GRAPHITE', w * 0.5, h * 0.38, w * 0.86);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('CEDAR WOOD · BRASS FERRULE', w * 0.5, h * 0.72, w * 0.86);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBadge = makeMesh('stand_rear_badge', makeRecessedPanel(0.28 * S, 0.068 * S, 0.024 * S, 0.012 * S, 0.010 * S, 0.004 * S), matBrass);
        rearBadge.rotation.y = Math.PI;
        rearBadge.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(rearBadge);

        const forkPts = [
            [-0.084 * S, 0.072 * S],
            [-0.064 * S, 0.072 * S],
            [-0.056 * S, 0.014 * S],
            [0.056 * S, 0.014 * S],
            [0.064 * S, 0.072 * S],
            [0.084 * S, 0.072 * S],
            [0.078 * S, -0.018 * S],
            [-0.078 * S, -0.018 * S]
        ];
        const forkGeo = makeBeveledExtrude(forkPts, 0.036 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        });
        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.038 * S, 0.024 * S],
            [0.022 * S, 0.052 * S],
            [0.024 * S, L.cradleRise - 0.018 * S],
            [0.034 * S, L.cradleRise],
            [0, L.cradleRise]
        ], 16);
        const padGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.105 * S, 0.005 * S, 2, 2.3);

        for (const [idx, sx] of [-1, 1].entries()) {
            const cx = sx * L.cradleSpanX;
            const side = idx === 0 ? 'l' : 'r';

            const stem = markNamedPart(makeMesh(`stand_cradle_stem_${side}`, stemGeo, matBrass));
            stem.position.set(cx, L.plinthH - 0.010 * S, 0);
            animGroup.add(stem);

            const fork = markNamedPart(makeMesh(`stand_cradle_fork_${side}`, forkGeo, matBrass));
            fork.position.set(cx, L.plinthH + L.cradleRise - 0.004 * S, 0);
            animGroup.add(fork);

            const pad = makeMesh(`stand_cradle_pad_${side}`, padGeo, matVelvet);
            pad.position.set(cx, L.plinthH + L.cradleRise + 0.012 * S, 0);
            animGroup.add(pad);
        }
        forkGeo.dispose();
        stemGeo.dispose();
        padGeo.dispose();

        if (hasPocketClip) {
            const shavingPts = [
                [L.plinthW * 0.20, L.plinthH + 0.012 * S, L.plinthD * 0.18],
                [L.plinthW * 0.25, L.plinthH + 0.026 * S, L.plinthD * 0.10],
                [L.plinthW * 0.29, L.plinthH + 0.018 * S, L.plinthD * 0.18],
                [L.plinthW * 0.26, L.plinthH + 0.010 * S, L.plinthD * 0.23],
                [L.plinthW * 0.22, L.plinthH + 0.020 * S, L.plinthD * 0.21]
            ];
            const shavingGeo = makeTaperedTube(shavingPts, [0.008 * S, 0.014 * S, 0.018 * S, 0.012 * S, 0.006 * S], 14, 6, {
                profile: 'ribbon', aspect: 0.24, widthHint: [0, 1, 0]
            });
            animGroup.add(makeMesh('stand_cedar_shaving', shavingGeo, matWood));
        }
    }

    addSocket('label_anchor', animGroup, [0, L.pencilY + L.rBarrel + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_pencil_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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