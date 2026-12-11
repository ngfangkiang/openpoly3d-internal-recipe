// Asset: pipa_chinese_lute | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 4-string Chinese Pipa lute on a carved rosewood stage display stand.
// 1:1 physical scale, zeroed cradle pivot, 6 xiang + 14 pin frets, recessed pegbox, and optional silk tassel + concert plinth.

export const meta = {
    id: 'pipa_chinese_lute',
    name: 'Pipa Chinese Lute',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'surface_placement'],
    sceneTags: ['pipa', 'lute', 'chinese', 'music', 'instrument', 'stage', 'wood', 'traditional', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_rosewood', options: ['imperial_rosewood', 'jade_sandalwood', 'obsidian_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyFullness: { type: 'number', group: 'proportion', default: 1.00, min: 0.88, max: 1.14, step: 0.06 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasConcertPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.00, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Rosewood Concert',
            values: { colorway: 'imperial_rosewood', accentColor: '', bodyFullness: 1.00, hasSilkTassel: true, hasConcertPlinth: true, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Compact Studio Stand',
            values: { colorway: 'jade_sandalwood', accentColor: '', bodyFullness: 0.88, hasSilkTassel: false, hasConcertPlinth: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Hall Masterpiece',
            values: { colorway: 'imperial_rosewood', accentColor: '#FFD166', bodyFullness: 1.14, hasSilkTassel: true, hasConcertPlinth: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Moonlit Recital Stage',
            values: { colorway: 'obsidian_lacquer', accentColor: '#FF9E2C', bodyFullness: 1.00, hasSilkTassel: true, hasConcertPlinth: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Jade Sandalwood Minimal',
            values: { colorway: 'jade_sandalwood', accentColor: '#00E5FF', bodyFullness: 1.06, hasSilkTassel: true, hasConcertPlinth: false, nightMode: false, scale: 1.00 }
        }
    },
    relatedAssets: ['guzheng_concert_zither', 'erhu_fiddle_stand', 'chinese_stage_drum', 'rosewood_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_rosewood', 'jade_sandalwood', 'obsidian_lacquer'], 'imperial_rosewood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyFullness = clamp(options.bodyFullness, 0.88, 1.14, 1.00);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasConcertPlinth = options.hasConcertPlinth !== undefined ? Boolean(options.hasConcertPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.00);

    setAppliedOptions({ colorway, accentColor, bodyFullness, hasSilkTassel, hasConcertPlinth, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_rosewood: {
            rosewood: '#5C2318',
            soundboard: '#E6C994',
            standWood: '#471B13',
            ivory: '#F6EEDF',
            brass: '#D8A648',
            velvet: '#8E1F2A',
            jade: '#4CA887',
            tassel: '#C92A38',
            glow: '#FF9E2C'
        },
        jade_sandalwood: {
            rosewood: '#7A4624',
            soundboard: '#EFE0BE',
            standWood: '#5A3319',
            ivory: '#FAF4E8',
            brass: '#CFA24E',
            velvet: '#235A58',
            jade: '#5BC29B',
            tassel: '#D9822B',
            glow: '#FFE08A'
        },
        obsidian_lacquer: {
            rosewood: '#242228',
            soundboard: '#DFC597',
            standWood: '#1B1A20',
            ivory: '#F2EFEA',
            brass: '#C9CDD4',
            velvet: '#2D3A6B',
            jade: '#5AC8C2',
            tassel: '#B8334A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = hasConcertPlinth ? 0.095 * S : 0;
    const bodyH = 0.560 * S;
    const neckH = 0.235 * S;
    const pegboxH = 0.145 * S;
    const cradleY = plinthH + 0.145 * S;

    const L = strictLayout({
        S,
        plinthH,
        plinthW: 0.52 * S,
        plinthD: 0.44 * S,
        plinthLowH: 0.055 * S,
        plinthUpH: 0.040 * S,
        footX: 0.155 * S,
        footW: 0.038 * S,
        footH: 0.036 * S,
        footD: 0.310 * S,
        cradleY,
        tiltRad: -0.095,
        bodyH,
        bodyHalfW: 0.168 * bodyFullness * S,
        bowlD: 0.088 * S,
        boardThick: 0.014 * S,
        boardFrontZ: 0.014 * S,
        neckH,
        neckTopY: bodyH + neckH - 0.025 * S,
        pegboxW: 0.052 * S,
        pegboxH,
        pegboxD: 0.042 * S,
        bridgeY: bodyH * 0.215,
        totalTopY: cradleY + bodyH + neckH + pegboxH + 0.11 * S,
        rPegBase: 0.0085 * S,
        rPegKnob: 0.0145 * S,
        rStringTreble: 0.0017 * S,
        rStringBass: 0.0026 * S,
        rJade: 0.019 * S,
        rTasselBell: 0.015 * S
    });

    const matRosewood = makeMat('mat_pipa_rosewood', 'wood_natural', {
        color: pal.rosewood, roughness: 0.44, metalness: 0.04,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSoundboard = makeMat('mat_pipa_soundboard', 'wood_natural', {
        color: pal.soundboard, roughness: 0.68, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matStandWood = makeMat('mat_pipa_stand_wood', 'primary_surface', {
        color: pal.standWood, roughness: 0.56, metalness: 0.03,
        microKind: 'wood'
    });
    const matIvory = makeMat('mat_pipa_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_pipa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_pipa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matJade = makeMat('mat_pipa_jade', 'glass_clear', {
        color: pal.jade, roughness: 0.16, metalness: 0.08,
        emissive: pal.jade, emissiveIntensity: nightMode ? 0.35 : 0.04,
        dayEmissive: pal.jade, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.jade, nightEmissiveIntensity: 0.35
    });
    const matTassel = makeMat('mat_pipa_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_pipa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMotifDecal = makeCanvasDecal('mat_pipa_motif_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(138, 72, 28, 0.62)';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(186, 128, 46, 0.55)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.38;
            const py = cy + Math.sin(a) * r * 0.38;
            ctx.fillStyle = 'rgba(168, 86, 36, 0.50)';
            ctx.beginPath();
            ctx.arc(px, py, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(216, 166, 72, 0.82)';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.52, metalness: 0.18 });

    const matPlaqueDecal = makeCanvasDecal('mat_pipa_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8A648';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2D28B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 52px serif';
        ctx.fillText('PIPA · CHINESE LUTE', w * 0.5, h * 0.42, w - 64);
        ctx.font = '600 28px sans-serif';
        ctx.fillStyle = '#CFA24E';
        ctx.fillText('FOUR-STRING CONCERT EDITION', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, transparent: false, roughness: 0.30, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipa_rosewood) matByName.mat_pipa_rosewood.color.set(p.rosewood);
        if (matByName.mat_pipa_soundboard) matByName.mat_pipa_soundboard.color.set(p.soundboard);
        if (matByName.mat_pipa_stand_wood) matByName.mat_pipa_stand_wood.color.set(p.standWood);
        if (matByName.mat_pipa_ivory) matByName.mat_pipa_ivory.color.set(p.ivory);
        if (matByName.mat_pipa_brass) matByName.mat_pipa_brass.color.set(p.brass);
        if (matByName.mat_pipa_velvet) matByName.mat_pipa_velvet.color.set(p.velvet);
        if (matByName.mat_pipa_tassel) matByName.mat_pipa_tassel.color.set(p.tassel);
        if (matByName.mat_pipa_jade) {
            matByName.mat_pipa_jade.color.set(p.jade);
            setDayEmissive(matByName.mat_pipa_jade, p.jade, 0.04);
            setNightEmissive(matByName.mat_pipa_jade, p.jade, 0.35);
        }
        if (matByName.mat_pipa_glow) {
            matByName.mat_pipa_glow.color.set(g);
            setDayEmissive(matByName.mat_pipa_glow, g, 0.18);
            setNightEmissive(matByName.mat_pipa_glow, g, 1.45);
        }
    });

    // ---- 1. Optional Stepped Concert Plinth + Engraved Plaque + Plectrum Picks ----
    if (hasConcertPlinth) {
        const plinthLower = markNamedPart(makeMesh(
            'pipa_plinth_lower',
            makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.012 * S, 2, 2.5),
            matStandWood
        ));
        plinthLower.position.set(0, L.plinthLowH * 0.5, 0);
        animGroup.add(plinthLower);

        const upW = L.plinthW - 0.056 * S;
        const upD = L.plinthD - 0.056 * S;
        const plinthUpper = markNamedPart(makeMesh(
            'pipa_plinth_upper',
            makeRoundedBox(upW, L.plinthUpH, upD, 0.010 * S, 2, 2.5),
            matRosewood
        ));
        plinthUpper.position.set(0, L.plinthLowH + L.plinthUpH * 0.5, 0);
        animGroup.add(plinthUpper);

        const velvetMat = makeMesh(
            'pipa_plinth_velvet_inlay',
            makeRoundedBox(upW - 0.045 * S, 0.008 * S, upD - 0.045 * S, 0.004 * S, 1, 2.5),
            matVelvet
        );
        velvetMat.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(velvetMat);

        const uplightBar = makeMesh(
            'pipa_stage_uplight',
            makeRoundedBox(0.20 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6),
            matGlow, false
        );
        uplightBar.position.set(0, L.plinthH + 0.005 * S, upD * 0.5 - 0.028 * S);
        animGroup.add(uplightBar);

        const plaqueW = 0.175 * S, plaqueH = 0.040 * S, plaqueD = 0.010 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'pipa_concert_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, plinthLower, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('pipa_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });

        const pickPad = makeMesh(
            'pipa_pick_cushion',
            makeRoundedBox(0.088 * S, 0.012 * S, 0.056 * S, 0.005 * S, 2, 2.4),
            matVelvet
        );
        pickPad.position.set(0.145 * S, L.plinthH + 0.006 * S, 0.115 * S);
        pickPad.rotation.y = -0.22;
        animGroup.add(pickPad);

        const pickPts = [
            [0, 0.020 * S], [0.011 * S, 0.004 * S], [0.009 * S, -0.016 * S],
            [0, -0.020 * S], [-0.009 * S, -0.016 * S], [-0.011 * S, 0.004 * S]
        ];
        const pickGeo = makeBeveledExtrude(pickPts, 0.004 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
        for (const [idx, dx] of [-0.018 * S, 0.018 * S].entries()) {
            const pickMesh = makeMesh(`pipa_plectrum_${idx + 1}`, pickGeo, matIvory);
            pickMesh.position.set(0.145 * S + dx, L.plinthH + 0.014 * S, 0.115 * S);
            pickMesh.rotation.y = -0.22 + (idx === 0 ? 0.18 : -0.15);
            animGroup.add(pickMesh);
        }
        pickGeo.dispose();
    }

    // ---- 2. Carved Rosewood A-Frame Stage Stand ----
    const footY = L.plinthH + L.footH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.footX;
        const foot = markNamedPart(makeMesh(
            `stand_foot_${tag}`,
            makeRoundedBox(L.footW, L.footH, L.footD, 0.009 * S, 2, 2.5),
            matStandWood
        ));
        foot.position.set(fx, footY, -0.010 * S);
        animGroup.add(foot);

        for (const [endTag, ez] of [['f', 0.135 * S], ['b', -0.155 * S]]) {
            const cap = makeMesh(
                `stand_ferrule_${tag}_${endTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.006 * S, L.footH + 0.004 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
                matBrass
            );
            cap.position.set(fx, footY, ez);
            animGroup.add(cap);
        }

        makeStrutBetween(
            `stand_cradle_arm_${tag}`,
            [fx, footY + 0.010 * S, 0.040 * S],
            [sgn * 0.118 * bodyFullness * S, L.cradleY + 0.028 * S, 0.020 * S],
            [0.015 * S, 0.013 * S], matStandWood, { parent: animGroup, embed: 0.014 * S }
        );

        const pad = makeMesh(
            `stand_cradle_pad_${tag}`,
            makeRoundedBox(0.036 * S, 0.026 * S, 0.088 * S, 0.010 * S, 2, 2.3),
            matVelvet
        );
        pad.position.set(sgn * 0.116 * bodyFullness * S, L.cradleY + 0.034 * S, -0.006 * S);
        pad.rotation.z = sgn * 0.42;
        animGroup.add(pad);

        makeStrutBetween(
            `stand_spine_strut_${tag}`,
            [fx, footY + 0.010 * S, -0.132 * S],
            [sgn * 0.022 * S, L.plinthH + 0.720 * S, -0.115 * S],
            [0.016 * S, 0.013 * S], matStandWood, { parent: animGroup, embed: 0.016 * S }
        );
    }

    makeStrutBetween('stand_stretcher_front', [-L.footX, footY, 0.095 * S], [L.footX, footY, 0.095 * S], 0.014 * S, matStandWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_stretcher_rear', [-L.footX, footY, -0.125 * S], [L.footX, footY, -0.125 * S], 0.014 * S, matStandWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('stand_rear_crossbar', [-0.092 * S, L.plinthH + 0.365 * S, -0.124 * S], [0.092 * S, L.plinthH + 0.365 * S, -0.124 * S], 0.013 * S, matStandWood, { parent: animGroup, embed: 0.014 * S });

    const rearMedallion = makeMesh(
        'stand_rear_medallion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4)),
        matBrass
    );
    rearMedallion.position.set(0, L.plinthH + 0.365 * S, -0.124 * S);
    animGroup.add(rearMedallion);

    const yokeHub = markNamedPart(makeMesh(
        'stand_neck_yoke_hub',
        makeRoundedBox(0.082 * S, 0.042 * S, 0.046 * S, 0.010 * S, 2, 2.5),
        matStandWood
    ));
    yokeHub.position.set(0, L.plinthH + 0.725 * S, -0.106 * S);
    animGroup.add(yokeHub);

    for (const sgn of [-1, 1]) {
        const arm = makeMesh(
            `stand_yoke_finger_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.030 * S, 0.056 * S, 0.007 * S, 2, 2.4),
            matVelvet
        );
        arm.position.set(sgn * 0.032 * S, L.plinthH + 0.725 * S, -0.072 * S);
        animGroup.add(arm);
    }

    // ---- 3. Pipa Instrument Hierarchy (Zeroed Cradle Pivot + Tilt Offset) ----
    const pipaPivot = markNamedPart(mountPivotAtLocal('pipa_cradle_pivot', animGroup, [0, L.cradleY, 0], {
        role: 'instrument_cradle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-10, 10] }
    }));
    const pipaTiltOff = makeOffsetGroup(pipaPivot, 'pipa_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // Pear-shaped soundbox width & bowl depth evaluation
    const evalPearHalfW = (t) => {
        if (t <= 0.02) return 0.16 * L.bodyHalfW;
        if (t <= 0.30) {
            const u = (t - 0.02) / 0.28;
            return (0.16 + 0.84 * Math.sin(u * Math.PI * 0.5)) * L.bodyHalfW;
        }
        const u = (t - 0.30) / 0.70;
        return (0.19 + 0.81 * Math.pow(Math.cos(u * Math.PI * 0.5), 1.28)) * L.bodyHalfW;
    };
    const evalBowlDepth = (t) => {
        if (t <= 0.04) return 0.24 * L.bowlD;
        if (t <= 0.34) {
            const u = (t - 0.04) / 0.30;
            return (0.24 + 0.76 * Math.sin(u * Math.PI * 0.5)) * L.bowlD;
        }
        const u = (t - 0.34) / 0.66;
        return (0.34 + 0.66 * Math.pow(Math.cos(u * Math.PI * 0.5), 1.12)) * L.bowlD;
    };

    // Half-pear D-profile: px along +X, py along -Z (vaulted rosewood back bowl)
    const bowlProfile = [];
    const backArcSegs = 12;
    for (let i = 0; i <= backArcSegs; i++) {
        const ang = (i / backArcSegs) * Math.PI;
        bowlProfile.push([Math.cos(ang), Math.sin(ang)]);
    }
    for (let i = 1; i < 4; i++) {
        const f = i / 4;
        bowlProfile.push([-1 + 2 * f, -0.02 * Math.sin(f * Math.PI)]);
    }

    const bodyPath = [];
    const bodyStations = [];
    const stationTs = [0.0, 0.04, 0.10, 0.18, 0.28, 0.40, 0.54, 0.68, 0.82, 0.93, 1.0];
    for (const t of stationTs) {
        bodyPath.push([0, t * L.bodyH, 0]);
        bodyStations.push({
            t,
            profile: bowlProfile,
            scaleX: t === 0 ? 0.012 * S : evalPearHalfW(t),
            scaleY: t === 0 ? 0.010 * S : evalBowlDepth(t)
        });
    }

    const bowlGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(20, 12),
        radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, -1],
        smoothCapNormals: true
    });
    const bowlMesh = markNamedPart(makeMesh('pipa_bowl_back', bowlGeo, matRosewood));
    pipaTiltOff.add(bowlMesh);

    // Pale Paulownia flat soundboard inset within dark rosewood binding rim
    const pearOutline = [];
    const outlineSteps = 14;
    for (let i = 0; i <= outlineSteps; i++) {
        const t = 0.025 + (i / outlineSteps) * 0.95;
        pearOutline.push([evalPearHalfW(t) * 0.92, t * L.bodyH]);
    }
    for (let i = outlineSteps; i >= 0; i--) {
        const t = 0.025 + (i / outlineSteps) * 0.95;
        pearOutline.push([-evalPearHalfW(t) * 0.92, t * L.bodyH]);
    }
    const boardGeo = makeBeveledExtrude(pearOutline, L.boardThick, 0.0035 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S
    });
    const soundboardMesh = markNamedPart(makeMesh('pipa_soundboard', boardGeo, matSoundboard));
    soundboardMesh.position.set(0, 0, L.boardThick * 0.5);
    pipaTiltOff.add(soundboardMesh);

    // Subtle traditional plum-blossom & cloud inlay decal on lower soundboard
    mountSurfaceDecal('pipa_soundboard_motif', soundboardMesh, matMotifDecal, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, -0.155 * S], surfaceOffset: 0.0045
    });

    // Bottom ivory endpin & brass tailpiece ferrule
    const endpinGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.013 * S, 0.012 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(10, 6));
    const endpin = makeMesh('pipa_tail_endpin', endpinGeo, matIvory);
    endpin.position.set(0, -0.014 * S, -0.018 * S);
    endpin.rotation.x = Math.PI;
    pipaTiltOff.add(endpin);
    endpinGeo.dispose();

    // ---- 4. Carved Neck, Recessed Pegbox, 4 Turned Tuning Pegs & Ruyi Scroll Finial ----
    const neckGeo = makeRoundedBox(0.062 * S, L.neckH, 0.036 * S, 0.010 * S, { segments: 2, smoothness: 2.4, taper: 0.76 });
    const neckMesh = markNamedPart(makeMesh('pipa_neck', neckGeo, matRosewood));
    neckMesh.position.set(0, L.bodyH + L.neckH * 0.5 - 0.028 * S, -0.006 * S);
    pipaTiltOff.add(neckMesh);

    const fingerboard = makeMesh(
        'pipa_neck_fingerboard',
        makeRoundedBox(0.050 * S, L.neckH - 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5, 0.78),
        matStandWood
    );
    fingerboard.position.set(0, L.bodyH + L.neckH * 0.5 - 0.026 * S, L.boardFrontZ - 0.002 * S);
    pipaTiltOff.add(fingerboard);

    const nutMesh = makeMesh(
        'pipa_ivory_nut',
        bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.011 * S, 0.016 * S, 0.003 * S, 1, 2.5)),
        matIvory
    );
    nutMesh.position.set(0, L.neckTopY - 0.004 * S, L.boardFrontZ + 0.005 * S);
    pipaTiltOff.add(nutMesh);

    // Pegbox angled slightly backward (-Z)
    const pegboxGroup = K.makeGroup('pipa_pegbox_group');
    pegboxGroup.position.set(0, L.neckTopY, -0.006 * S);
    pegboxGroup.rotation.x = -0.24;
    pipaTiltOff.add(pegboxGroup);

    const pegboxMesh = markNamedPart(makeMesh(
        'pipa_pegbox',
        makeRecessedPanel(L.pegboxW, L.pegboxH, L.pegboxD, 0.011 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' }),
        matRosewood
    ));
    pegboxMesh.position.set(0, L.pegboxH * 0.5 - 0.010 * S, 0);
    pegboxGroup.add(pegboxMesh);

    // 4 Oversized Sculpted Turned Tuning Pegs (2 Left, 2 Right)
    const pegGeo = makeLatheProfile([
        [0, 0], [L.rPegBase, 0], [L.rPegBase * 0.92, 0.048 * S],
        [L.rPegKnob * 0.85, 0.064 * S], [L.rPegKnob, 0.088 * S],
        [L.rPegKnob * 0.78, 0.108 * S], [L.rPegKnob * 0.45, 0.118 * S], [0, 0.122 * S]
    ], lodSeg(12, 8));
    const pegCapGeo = makeLatheProfile([
        [0, 0.104 * S], [L.rPegKnob * 0.84, 0.104 * S], [L.rPegKnob * 0.58, 0.120 * S], [0, 0.126 * S]
    ], lodSeg(10, 6));
    const pegRingGeo = makeLatheProfile([
        [0, 0.042 * S], [L.rPegBase * 1.32, 0.042 * S], [L.rPegBase * 1.32, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(10, 6));

    const pegYOffsets = [0.036 * S, 0.092 * S];
    for (const [rowIdx, py] of pegYOffsets.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${sgn > 0 ? 'l' : 'r'}_${rowIdx + 1}`;
            const peg = markNamedPart(makeMesh(`pipa_peg_${tag}`, pegGeo, matStandWood));
            peg.position.set(sgn * 0.008 * S, py, 0);
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            const cap = makeMesh(`pipa_peg_cap_${tag}`, pegCapGeo, matIvory);
            cap.position.copy(peg.position);
            cap.rotation.copy(peg.rotation);
            const ring = makeMesh(`pipa_peg_ring_${tag}`, pegRingGeo, matBrass);
            ring.position.copy(peg.position);
            ring.rotation.copy(peg.rotation);
            pegboxGroup.add(peg, cap, ring);
        }
    }
    pegGeo.dispose();
    pegCapGeo.dispose();
    pegRingGeo.dispose();

    // Carved Ruyi / Phoenix-Scroll Headstock Finial sweeping gracefully backward (-Z)
    const scrollPts = [
        [0.016 * S, 0], [0.012 * S, 0.048 * S], [-0.012 * S, 0.092 * S],
        [-0.048 * S, 0.106 * S], [-0.072 * S, 0.082 * S], [-0.062 * S, 0.046 * S],
        [-0.032 * S, 0.042 * S], [-0.024 * S, 0.064 * S], [-0.014 * S, 0.036 * S],
        [-0.018 * S, 0]
    ];
    const finialGeo = makeBeveledExtrude(scrollPts, 0.028 * S, 0.005 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.004 * S
    });
    const finialMesh = markNamedPart(makeMesh('pipa_headstock_finial', finialGeo, matRosewood));
    finialMesh.position.set(0, L.pegboxH - 0.018 * S, 0);
    pegboxGroup.add(finialMesh);

    const finialGemGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.015 * S, 0.006 * S], [0.009 * S, 0.012 * S], [0, 0.013 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const gem = makeMesh(`pipa_finial_jade_${sgn > 0 ? 'l' : 'r'}`, finialGemGeo, matJade);
        gem.position.set(sgn * 0.012 * S, L.pegboxH + 0.056 * S, -0.048 * S);
        gem.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pegboxGroup.add(gem);
    }
    finialGemGeo.dispose();

    // ---- 5. 6 Upper Xiang Ledges + 14 Lower Pin Frets ----
    const xiangCount = 6;
    for (let i = 0; i < xiangCount; i++) {
        const u = i / (xiangCount - 1);
        const xy = L.neckTopY - 0.028 * S - u * 0.215 * S;
        const xw = (0.042 + u * 0.022) * S;
        const xh = (0.010 - u * 0.002) * S;
        const xd = (0.017 - u * 0.005) * S;
        const xiang = makeMesh(
            `pipa_xiang_${i + 1}`,
            makeRoundedBox(xw, xh, xd, 0.0025 * S, 1, 2.5),
            matIvory
        );
        xiang.position.set(0, xy, L.boardFrontZ + xd * 0.5 - 0.002 * S);
        pipaTiltOff.add(xiang);
    }

    const pinCount = 14;
    for (let i = 0; i < pinCount; i++) {
        const u = i / (pinCount - 1);
        const py = L.bodyH * (0.865 - u * 0.375);
        const t = py / L.bodyH;
        const maxW = evalPearHalfW(t) * 1.48;
        const pw = Math.min(maxW, (0.068 + u * 0.064) * S);
        const pin = makeMesh(
            `pipa_pin_${i + 1}`,
            makeRoundedBox(pw, 0.005 * S, 0.007 * S, 0.0015 * S, 1, 2.6),
            matIvory
        );
        pin.position.set(0, py, L.boardFrontZ + 0.0025 * S);
        pipaTiltOff.add(pin);
    }

    // ---- 6. Fushou Bridge / Tailpiece & 4 Taut Strings ----
    const bridgeW = 0.118 * S;
    const bridgeMesh = markNamedPart(makeMesh(
        'pipa_fushou_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4)),
        matStandWood
    ));
    bridgeMesh.position.set(0, L.bridgeY, L.boardFrontZ + 0.009 * S);
    pipaTiltOff.add(bridgeMesh);

    const saddleMesh = makeMesh(
        'pipa_bridge_saddle',
        makeRoundedBox(bridgeW * 0.86, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5),
        matIvory
    );
    saddleMesh.position.set(0, L.bridgeY + 0.015 * S, L.boardFrontZ + 0.019 * S);
    pipaTiltOff.add(saddleMesh);

    const stringZBridge = L.boardFrontZ + 0.021 * S;
    const stringZNut = L.boardFrontZ + 0.015 * S;
    const pegTargets = [
        [-0.010 * S, L.neckTopY + 0.036 * S, -0.010 * S],
        [-0.004 * S, L.neckTopY + 0.090 * S, -0.022 * S],
        [0.004 * S, L.neckTopY + 0.090 * S, -0.022 * S],
        [0.010 * S, L.neckTopY + 0.036 * S, -0.010 * S]
    ];
    for (let s = 0; s < 4; s++) {
        const f = (s - 1.5) / 1.5;
        const bx = f * 0.032 * S;
        const nx = f * 0.016 * S;
        const rStr = L.rStringBass + (L.rStringTreble - L.rStringBass) * (s / 3);
        makeStrutBetween(
            `pipa_string_${s + 1}`,
            [bx, L.bridgeY + 0.008 * S, stringZBridge],
            [nx, L.neckTopY - 0.002 * S, stringZNut],
            rStr, matBrass, { parent: pipaTiltOff, embed: 0.002 * S, radialSeg: 6, shadow: false }
        );
        makeStrutBetween(
            `pipa_string_head_${s + 1}`,
            [nx, L.neckTopY - 0.002 * S, stringZNut],
            pegTargets[s],
            rStr, matBrass, { parent: pipaTiltOff, embed: 0.003 * S, radialSeg: 6, shadow: false }
        );
        const pinStud = makeMesh(
            `pipa_bridge_pin_${s + 1}`,
            makeRoundedBox(0.006 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5),
            matBrass
        );
        pinStud.position.set(bx, L.bridgeY - 0.006 * S, L.boardFrontZ + 0.020 * S);
        pipaTiltOff.add(pinStud);
    }

    // ---- 7. Optional Hanging Silk Knot, Jade Bi-Disc & Tassel ----
    if (hasSilkTassel) {
        const tasselAnchor = K.makeGroup('pipa_tassel_anchor');
        tasselAnchor.position.set(0, L.pegboxH + 0.044 * S, -0.056 * S);
        tasselAnchor.rotation.x = 0.24 - L.tiltRad;
        pegboxGroup.add(tasselAnchor);

        const cordGeo = makeTaperedTube(
            [[0, 0.006 * S, 0], [0.004 * S, -0.040 * S, -0.004 * S], [0, -0.085 * S, 0]],
            0.0032 * S, 8, 6
        );
        const cordMesh = makeMesh('pipa_tassel_cord', cordGeo, matTassel);
        tasselAnchor.add(cordMesh);

        const knotMesh = makeMesh(
            'pipa_silk_knot',
            makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.3),
            matTassel
        );
        knotMesh.position.set(0, -0.088 * S, 0);
        knotMesh.rotation.z = Math.PI * 0.25;
        tasselAnchor.add(knotMesh);

        const jadeDiscGeo = makeLatheProfile([
            [0.006 * S, -0.005 * S], [L.rJade, -0.005 * S], [L.rJade, 0.005 * S],
            [0.006 * S, 0.005 * S], [0.006 * S, -0.005 * S]
        ], lodSeg(14, 8));
        const jadeDisc = markNamedPart(makeMesh('pipa_jade_pendant', jadeDiscGeo, matJade));
        jadeDisc.position.set(0, -0.122 * S, 0);
        jadeDisc.rotation.x = Math.PI * 0.5;
        tasselAnchor.add(jadeDisc);
        jadeDiscGeo.dispose();

        const tasselCapGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [L.rTasselBell, -0.016 * S], [0.011 * S, -0.022 * S], [0, -0.022 * S]
        ], lodSeg(10, 6));
        const tasselCap = makeMesh('pipa_tassel_bell', tasselCapGeo, matBrass);
        tasselCap.position.set(0, -0.146 * S, 0);
        tasselAnchor.add(tasselCap);
        tasselCapGeo.dispose();

        const tasselSkirtGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.017 * S, -0.055 * S], [0.021 * S, -0.115 * S], [0, -0.120 * S]
        ], lodSeg(12, 8));
        const tasselSkirt = markNamedPart(makeMesh('pipa_silk_tassel', tasselSkirtGeo, matTassel));
        tasselSkirt.position.set(0, -0.165 * S, 0);
        tasselAnchor.add(tasselSkirt);
        tasselSkirtGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.plinthH + 0.01 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', pipaTiltOff, [0, L.bridgeY, L.boardFrontZ + 0.03 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_pipa_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pipaTiltOff, { name: 'col_pipa_lute_body', type: 'capsule', parentNode: pipaTiltOff, axis: 'y', layer: 'prop' });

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