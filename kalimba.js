// Asset: kalimba | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Artisan 17-key wooden thumb piano with sculpted resonator box, curved spring-steel tines,
// vibrato back ports, optional A-frame display plinth + brass tuning hammer, and night acoustic glow.

export const meta = {
    id: 'kalimba',
    name: 'Artisan 17-Key Kalimba',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'product_display'],
    sceneTags: ['kalimba', 'thumb_piano', 'instrument', 'music', 'artisan', 'wood', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'koa_amber', options: ['koa_amber', 'mahogany_rose', 'acrylic_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.04 },
        tineCount: { type: 'number', group: 'structure', default: 17, min: 9, max: 17, step: 4 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Koa Amber 17-Key', values: { colorway: 'koa_amber', accentColor: '', bodyThickness: 0.22, tineCount: 17, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel 9-Key Pocket', values: { colorway: 'mahogany_rose', accentColor: '', bodyThickness: 0.16, tineCount: 9, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Concert Koa Edition', values: { colorway: 'koa_amber', accentColor: '', bodyThickness: 0.28, tineCount: 17, hasDisplayStand: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Crystal Stage Glow', values: { colorway: 'acrylic_crystal', accentColor: '#00E5FF', bodyThickness: 0.24, tineCount: 17, hasDisplayStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mahogany 13-Key Solo', values: { colorway: 'mahogany_rose', accentColor: '#FF9E2C', bodyThickness: 0.20, tineCount: 13, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_ukulele', 'wooden_metronome', 'vinyl_record_player', 'studio_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeOffsetGroup, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['koa_amber', 'mahogany_rose', 'acrylic_crystal'], 'koa_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.16, 0.28, 0.22);
    const rawTines = clampInt(options.tineCount, 9, 17, 17);
    const tineCount = rawTines <= 10 ? 9 : rawTines <= 14 ? 13 : 17;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, tineCount, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        koa_amber: { body: '#A56A3A', darkWood: '#5A341A', stand: '#6E4424', steel: '#C8D3DF', brass: '#D4A24C', leather: '#5A3A22', rubber: '#262A32', glow: '#FF9E2C', isAcrylic: false },
        mahogany_rose: { body: '#7C382B', darkWood: '#3F1C17', stand: '#4E2620', steel: '#D0D8E2', brass: '#E0B25A', leather: '#47281C', rubber: '#22252C', glow: '#FFB74D', isAcrylic: false },
        acrylic_crystal: { body: '#BFE4F5', darkWood: '#32485C', stand: '#2C3440', steel: '#DCE6F0', brass: '#B8C4D0', leather: '#2F465E', rubber: '#1F242C', glow: '#00E5FF', isAcrylic: true }
    };
    const pal = PALETTES[colorway] || PALETTES.koa_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        tineCount,
        hasDisplayStand,
        plinthW: 0.78 * S,
        plinthH: 0.11 * S,
        plinthD: 0.56 * S,
        bodyH: 0.86 * S,
        topW: 0.54 * S,
        botW: 0.68 * S,
        waistW: 0.60 * S,
        bodyD: bodyThickness * S,
        bodyBevel: 0.022 * S,
        rHole: 0.125 * S,
        rPort: 0.048 * S,
        rScrew: 0.015 * S,
        rSaddle: 0.012 * S,
        rJack: 0.022 * S,
        rCore: 0.052 * S,
        bridgeY: 0.25 * S,
        holeY: -0.10 * S,
        bodyCenterY: (hasDisplayStand ? 0.60 : 0.45) * S
    });

    const matBody = makeMat('mat_kalimba_body', pal.isAcrylic ? 'primary_surface' : 'wood_natural', {
        color: pal.body,
        roughness: pal.isAcrylic ? 0.18 : 0.70,
        metalness: pal.isAcrylic ? 0.06 : 0.02,
        hdrClearcoat: pal.isAcrylic ? 0.85 : 0.22
    });
    const matDarkWood = makeMat('mat_kalimba_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matStand = makeMat('mat_kalimba_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.72, metalness: 0.02
    });
    const matSteel = makeMat('mat_kalimba_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_kalimba_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_kalimba_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_kalimba_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCavity = makeMat('mat_kalimba_cavity', 'secondary_trim', {
        color: '#18110D', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_kalimba_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_kalimba_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14110F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`KALIMBA ${L.tineCount}-KEY`, w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('C MAJOR · ARTISAN SERIES', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matRosette = makeCanvasDecal('mat_kalimba_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
        grad.addColorStop(0, '#2B1B12');
        grad.addColorStop(0.75, '#170E09');
        grad.addColorStop(1, '#0E0805');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E8D5B5';
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANDCRAFTED', cx, cy + r * 0.42, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.04 });

    const noteOrder17 = ['D', 'B', 'G', 'E', 'C', 'A', 'F', 'D', 'C', 'E', 'G', 'B', 'D', 'F', 'A', 'C', 'E'];
    const sliceOffset = Math.floor((17 - L.tineCount) * 0.5);
    const activeNotes = noteOrder17.slice(sliceOffset, sliceOffset + L.tineCount);
    const matNoteStrip = makeCanvasDecal('mat_kalimba_note_strip', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24150E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        const step = (w - 40) / L.tineCount;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 34px sans-serif';
        for (let i = 0; i < L.tineCount; i++) {
            const x = 20 + (i + 0.5) * step;
            const isCenter = i === Math.floor(L.tineCount * 0.5);
            ctx2d.fillStyle = isCenter ? '#FF9E2C' : '#F6E7CB';
            ctx2d.fillText(activeNotes[i], x, h * 0.52, step * 0.86);
        }
    }, { width: 512, height: 96, roughness: 0.55, metalness: 0.06 });

    const matBackSeal = makeCanvasDecal('mat_kalimba_back_seal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#2A1910';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E4C3';
        ctx2d.font = 'bold 30px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LUTHIER', cx, cy - 22, r * 1.3);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(`${L.tineCount} KEYS`, cx, cy + 26, r * 1.3);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.koa_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kalimba_body) {
            matByName.mat_kalimba_body.color.set(p.body);
            setBasePbr(matByName.mat_kalimba_body, { roughness: p.isAcrylic ? 0.18 : 0.70, metalness: p.isAcrylic ? 0.06 : 0.02 });
        }
        if (matByName.mat_kalimba_dark_wood) matByName.mat_kalimba_dark_wood.color.set(p.darkWood);
        if (matByName.mat_kalimba_stand) matByName.mat_kalimba_stand.color.set(p.stand);
        if (matByName.mat_kalimba_steel) matByName.mat_kalimba_steel.color.set(p.steel);
        if (matByName.mat_kalimba_brass) matByName.mat_kalimba_brass.color.set(p.brass);
        if (matByName.mat_kalimba_leather) matByName.mat_kalimba_leather.color.set(p.leather);
        if (matByName.mat_kalimba_glow) {
            matByName.mat_kalimba_glow.color.set(g);
            setDayEmissive(matByName.mat_kalimba_glow, g, 0.22);
            setNightEmissive(matByName.mat_kalimba_glow, g, 1.45);
        }
        if (matByName.mat_kalimba_plaque_decal) {
            setDayEmissive(matByName.mat_kalimba_plaque_decal, g, 0.12);
            setNightEmissive(matByName.mat_kalimba_plaque_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('kalimba_body_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'showcase_instrument', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const bodyTiltOff = makeOffsetGroup(bodyPivot, 'kalimba_tilt_offset', { rot: [L.hasDisplayStand ? -0.18 : 0, 0, 0] });

    const halfH = L.bodyH * 0.5;
    const topHW = L.topW * 0.5;
    const botHW = L.botW * 0.5;
    const waistHW = L.waistW * 0.5;
    const bodyPts = [
        [-botHW * 0.82, -halfH],
        [botHW * 0.82, -halfH],
        [botHW, -halfH * 0.52],
        [waistHW, halfH * 0.14],
        [topHW, halfH * 0.86],
        [topHW * 0.80, halfH],
        [-topHW * 0.80, halfH],
        [-topHW, halfH * 0.86],
        [-waistHW, halfH * 0.14],
        [-botHW, -halfH * 0.52]
    ];
    const bodyGeo = makeBeveledExtrude(bodyPts, L.bodyD, L.bodyBevel, {
        axis: 'z', cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const bodyMesh = markNamedPart(makeMesh('kalimba_soundbox', bodyGeo, matBody));
    bodyTiltOff.add(bodyMesh);

    const frontZ = L.bodyD * 0.5 + L.bodyBevel;
    const backZ = -(L.bodyD * 0.5 + L.bodyBevel);

    const soundHoleWell = makeMesh('kalimba_soundhole_well', new THREE.CylinderGeometry(L.rHole * 0.90, L.rHole * 0.90, 0.012 * S, 24), matCavity);
    soundHoleWell.rotation.x = Math.PI * 0.5;
    soundHoleWell.position.set(0, L.holeY, frontZ + 0.002 * S);
    bodyTiltOff.add(soundHoleWell);

    const rosetteGeo = makeLatheProfile([
        [L.rHole * 0.88, 0],
        [L.rHole * 1.18, 0],
        [L.rHole * 1.18, 0.012 * S],
        [L.rHole * 1.06, 0.020 * S],
        [L.rHole * 0.92, 0.020 * S],
        [L.rHole * 0.88, 0.010 * S],
        [L.rHole * 0.88, 0]
    ], 28);
    const rosetteRing = markNamedPart(makeMesh('kalimba_rosette_collar', rosetteGeo, matDarkWood));
    rosetteRing.rotation.x = Math.PI * 0.5;
    rosetteRing.position.set(0, L.holeY, frontZ - 0.004 * S);
    bodyTiltOff.add(rosetteRing);
    rosetteGeo.dispose();

    const holeHaloGeo = new THREE.TorusGeometry(L.rHole * 0.93, 0.008 * S, 8, 28);
    const holeHalo = makeMesh('kalimba_soundhole_glow_ring', holeHaloGeo, matGlow, false);
    holeHalo.position.set(0, L.holeY, frontZ + 0.013 * S);
    bodyTiltOff.add(holeHalo);
    holeHaloGeo.dispose();

    mountSurfaceDecal('kalimba_rosette_label', soundHoleWell, matRosette, [L.rHole * 1.62, L.rHole * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyTiltOff
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyTiltOff, [0, L.holeY, frontZ + 0.020 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    const chimeStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    chimeStarGeo.scale(1.0, 1.0, 0.36);
    corePivot.add(makeMesh('kalimba_acoustic_chime_core', chimeStarGeo, matGlow, false));
    chimeStarGeo.dispose();

    const bridgeSpanW = L.topW * 0.84;
    const pillowBlock = markNamedPart(makeMesh('kalimba_pillow_block', makeRoundedBox(bridgeSpanW, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.5), matDarkWood));
    pillowBlock.position.set(0, L.bridgeY + 0.072 * S, frontZ + 0.010 * S);
    const saddleBase = markNamedPart(makeMesh('kalimba_saddle_block', makeRoundedBox(bridgeSpanW * 0.98, 0.036 * S, 0.034 * S, 0.007 * S, 2, 2.5), matDarkWood));
    saddleBase.position.set(0, L.bridgeY - 0.036 * S, frontZ + 0.010 * S);
    const saddleRodGeo = makeLatheProfile([[0, 0], [L.rSaddle, 0], [L.rSaddle, bridgeSpanW * 0.96], [0, bridgeSpanW * 0.96]], 12);
    const saddleRod = markNamedPart(makeMesh('kalimba_saddle_rod', saddleRodGeo, matSteel));
    saddleRod.rotation.z = -Math.PI * 0.5;
    saddleRod.position.set(-bridgeSpanW * 0.48, L.bridgeY - 0.036 * S, frontZ + 0.028 * S);
    const pressureBar = markNamedPart(makeMesh('kalimba_pressure_bar', bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpanW * 1.02, 0.038 * S, 0.026 * S, 0.006 * S, 2, 2.5)), matSteel));
    pressureBar.position.set(0, L.bridgeY + 0.020 * S, frontZ + 0.034 * S);
    bodyTiltOff.add(pillowBlock, saddleBase, saddleRod, pressureBar);
    saddleRodGeo.dispose();

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew * 0.55, 0], [L.rScrew * 0.55, 0.016 * S], [L.rScrew, 0.018 * S], [L.rScrew * 0.82, 0.030 * S], [0, 0.032 * S]], 10);
    for (let i = 0; i < 5; i++) {
        const u = (i / 4) * 2 - 1;
        const screw = makeMesh(`kalimba_bridge_screw_${i + 1}`, screwGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(u * (bridgeSpanW * 0.44), L.bridgeY + 0.020 * S, frontZ + 0.030 * S);
        bodyTiltOff.add(screw);
    }
    screwGeo.dispose();

    const noteBacking = makeMesh('kalimba_note_strip_plate', makeRoundedBox(bridgeSpanW * 0.94, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.5), matDarkWood);
    noteBacking.position.set(0, L.bridgeY + 0.128 * S, frontZ + 0.003 * S);
    bodyTiltOff.add(noteBacking);
    mountSurfaceDecal('kalimba_note_strip_face', noteBacking, matNoteStrip, [bridgeSpanW * 0.90, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bodyTiltOff
    });

    const tineSpreadW = bridgeSpanW * 0.88;
    const tineSpacing = tineSpreadW / Math.max(L.tineCount - 1, 1);
    const tineW = Math.min(0.022 * S, tineSpacing * 0.72);
    const centerIdx = Math.floor(L.tineCount * 0.5);
    const dotGeo = new THREE.SphereGeometry(tineW * 0.30, 8, 6);
    for (let i = 0; i < L.tineCount; i++) {
        const distNorm = Math.abs(i - centerIdx) / Math.max(centerIdx, 1);
        const x = (i - centerIdx) * tineSpacing;
        const tineLen = (0.48 - 0.17 * distNorm) * S;
        const yTop = L.bridgeY + 0.088 * S;
        const yBot = yTop - tineLen;
        const zBase = frontZ + 0.032 * S;
        const zMid = frontZ + 0.044 * S;
        const zTip = frontZ + 0.062 * S;
        const tinePts = [
            [x, yTop, zBase],
            [x, L.bridgeY + 0.020 * S, zBase + 0.006 * S],
            [x, L.bridgeY - 0.036 * S, zMid],
            [x, yBot + 0.055 * S, zMid + 0.004 * S],
            [x, yBot, zTip]
        ];
        const tineGeo = makeTaperedTube(tinePts, [tineW * 0.48, tineW * 0.50, tineW * 0.52, tineW * 0.54, tineW * 0.56], 10, 6, {
            profile: 'strap', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true
        });
        const tineMesh = makeMesh(`kalimba_tine_${i + 1}`, tineGeo, matSteel);
        if (i === centerIdx) markNamedPart(tineMesh);
        bodyTiltOff.add(tineMesh);
        tineGeo.dispose();

        if (i === centerIdx || Math.abs(i - centerIdx) % 3 === 0) {
            const dot = makeMesh(`kalimba_tine_dot_${i + 1}`, dotGeo, i === centerIdx ? matBrass : matDarkWood);
            dot.position.set(x, yBot + 0.038 * S, zMid + 0.011 * S);
            dot.scale.set(1.0, 1.0, 0.35);
            bodyTiltOff.add(dot);
        }
    }
    dotGeo.dispose();

    const portRingGeo = makeLatheProfile([
        [L.rPort * 0.84, 0], [L.rPort * 1.18, 0], [L.rPort * 1.18, 0.012 * S],
        [L.rPort * 0.92, 0.016 * S], [L.rPort * 0.84, 0.008 * S], [L.rPort * 0.84, 0]
    ], 18);
    const portWellGeo = new THREE.CylinderGeometry(L.rPort * 0.86, L.rPort * 0.86, 0.010 * S, 18);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.botW * 0.22);
        const py = 0.08 * S;
        const pRing = makeMesh(`kalimba_back_port_ring_${tag}`, portRingGeo, matBrass);
        pRing.rotation.x = -Math.PI * 0.5;
        pRing.position.set(px, py, backZ + 0.004 * S);
        const pWell = makeMesh(`kalimba_back_port_well_${tag}`, portWellGeo, matCavity);
        pWell.rotation.x = Math.PI * 0.5;
        pWell.position.set(px, py, backZ - 0.002 * S);
        bodyTiltOff.add(pRing, pWell);
    }
    portRingGeo.dispose();
    portWellGeo.dispose();

    const rearBay = markNamedPart(makeMesh('kalimba_rear_service_bay', makeRecessedPanel(0.28 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S), matDarkWood));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, -0.22 * S, backZ + 0.004 * S);
    const backSealPlate = makeMesh('kalimba_back_seal_plate', new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.012 * S, 20), matDarkWood);
    backSealPlate.rotation.x = Math.PI * 0.5;
    backSealPlate.position.set(0, 0.26 * S, backZ - 0.002 * S);
    bodyTiltOff.add(rearBay, backSealPlate);
    mountSurfaceDecal('kalimba_back_seal_face', backSealPlate, matBackSeal, [0.118 * S, 0.118 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyTiltOff
    });

    const jackCollarGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.020 * S], [L.rJack * 0.72, 0.022 * S], [L.rJack * 0.72, 0.036 * S], [0, 0.036 * S]], 12);
    const jackCollar = makeMesh('kalimba_pickup_jack', jackCollarGeo, matBrass);
    jackCollar.rotation.z = Math.PI * 0.5;
    jackCollar.position.set(-botHW * 0.90, -halfH * 0.62, 0);
    bodyTiltOff.add(jackCollar);
    jackCollarGeo.dispose();

    const lanyardPts = [
        [-botHW * 0.94, -halfH * 0.28, 0],
        [-botHW * 1.12, -halfH * 0.34, 0.035 * S],
        [-botHW * 1.16, -halfH * 0.56, 0.025 * S],
        [-botHW * 1.06, -halfH * 0.68, -0.022 * S],
        [-botHW * 0.92, -halfH * 0.34, -0.010 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.011 * S, 16, 8, { profile: 'round', capEnds: true });
    const lanyardMesh = markNamedPart(makeMesh('kalimba_wrist_lanyard', lanyardGeo, matLeather));
    const lanyardBead = makeMesh('kalimba_lanyard_bead', new THREE.SphereGeometry(0.020 * S, 10, 8), matBrass);
    lanyardBead.position.set(-botHW * 1.14, -halfH * 0.45, 0.030 * S);
    bodyTiltOff.add(lanyardMesh, lanyardBead);
    lanyardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const guard = makeMesh(`kalimba_corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.11 * S, L.bodyD * 0.92, 0.012 * S, 2, 2.4)), matBrass);
        guard.position.set(sgn * (botHW * 0.94), -halfH * 0.72, 0);
        guard.rotation.z = sgn * 0.24;
        bodyTiltOff.add(guard);
    }

    if (L.hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('kalimba_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness), matRubber));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        const plinthTop = makeMesh('kalimba_plinth_deck', makeRoundedBox(L.plinthW * 0.92, 0.026 * S, L.plinthD * 0.90, 0.010 * S, 2, 2.5), matStand);
        plinthTop.position.set(0, L.plinthH + 0.022 * S, 0);
        animGroup.add(plinth, plinthTop);

        const footGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.024 * S], [0, 0.024 * S]], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`kalimba_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('kalimba_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.6), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('kalimba_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradlePts = [
            [-0.14 * S, 0], [0.16 * S, 0], [0.16 * S, 0.09 * S],
            [0.09 * S, 0.09 * S], [0.06 * S, 0.05 * S], [-0.04 * S, 0.06 * S],
            [-0.10 * S, 0.34 * S], [-0.17 * S, 0.32 * S]
        ];
        const cradleGeo = makeBeveledExtrude(cradlePts, 0.036 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
        });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.botW * 0.30);
            const arm = markNamedPart(makeMesh(`kalimba_cradle_arm_${tag}`, cradleGeo, matStand));
            arm.position.set(armX, L.plinthH + 0.026 * S, 0.02 * S);
            const pad = makeMesh(`kalimba_cradle_pad_${tag}`, makeRoundedBox(0.044 * S, 0.020 * S, 0.14 * S, 0.006 * S, 1, 2.5), matLeather);
            pad.position.set(armX, L.plinthH + 0.082 * S, 0.03 * S);
            pad.rotation.x = -0.18;
            animGroup.add(arm, pad);
        }
        cradleGeo.dispose();

        makeStrutBetween('kalimba_cradle_crossbar', [-L.botW * 0.30, L.plinthH + 0.18 * S, -0.08 * S], [L.botW * 0.30, L.plinthH + 0.18 * S, -0.08 * S], 0.015 * S, matBrass, {
            parent: animGroup, embed: 0.014 * S
        });

        const hammerX = L.plinthW * 0.37;
        const hammerY = L.plinthH + 0.062 * S;
        for (const sz of [-1, 1]) {
            const hook = makeMesh(`kalimba_hammer_rest_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.028 * S, 0.046 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
            hook.position.set(hammerX, L.plinthH + 0.044 * S, sz * 0.095 * S);
            animGroup.add(hook);
        }
        const handleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.01 * S], [0.016 * S, 0.12 * S], [0.011 * S, 0.25 * S], [0, 0.26 * S]], 10);
        const hammerHandle = markNamedPart(makeMesh('kalimba_tuning_hammer_handle', handleGeo, matDarkWood));
        hammerHandle.rotation.x = -Math.PI * 0.5;
        hammerHandle.position.set(hammerX, hammerY, 0.15 * S);
        const hammerHead = markNamedPart(makeMesh('kalimba_tuning_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.5)), matSteel));
        hammerHead.position.set(hammerX, hammerY, -0.105 * S);
        animGroup.add(hammerHandle, hammerHead);
        handleGeo.dispose();
    } else {
        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, L.bodyD * 0.72, 0.009 * S, 2, 2.5);
        for (const sgn of [-1, 1]) {
            const foot = makeMesh(`kalimba_base_bumper_${sgn > 0 ? 'l' : 'r'}`, footGeo, matRubber);
            foot.position.set(sgn * (L.botW * 0.28), -halfH - 0.006 * S, 0);
            bodyTiltOff.add(foot);
        }
        footGeo.dispose();
    }

    const labelY = L.bodyCenterY + halfH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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