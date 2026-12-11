// Asset: upright_piano | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated top acoustic lid (with recessed harp cavity) + hinged fallboard over 4-octave keyboard

export const meta = {
    id: 'upright_piano',
    name: 'Upright Piano',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['musical_instrument', 'openable_lid', 'surface_placement'],
    sceneTags: ['piano', 'upright_piano', 'music', 'stage', 'furniture', 'instrument', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ebony_gloss',
            options: ['ebony_gloss', 'mahogany_classic', 'ivory_parlor']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.12, max: 1.38, step: 0.06 },
        hasMusicLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Concert Ebony Upright',
            values: { colorway: 'ebony_gloss', accentColor: '', bodyHeight: 1.24, hasMusicLamp: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Closed Ivory Studio',
            values: { colorway: 'ivory_parlor', accentColor: '', bodyHeight: 1.12, hasMusicLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Mahogany Upright',
            values: { colorway: 'mahogany_classic', accentColor: '', bodyHeight: 1.38, hasMusicLamp: true, openAmount: 1.0, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Recital',
            values: { colorway: 'ebony_gloss', accentColor: '#FF9E2C', bodyHeight: 1.26, hasMusicLamp: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Parlor Mahogany Bare',
            values: { colorway: 'mahogany_classic', accentColor: '#00E5FF', bodyHeight: 1.30, hasMusicLamp: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['piano_bench', 'metronome_classic', 'music_stand_brass', 'stage_spotlight_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_gloss', 'mahogany_classic', 'ivory_parlor'], 'ebony_gloss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 1.12, 1.38, 1.24);
    const hasMusicLamp = options.hasMusicLamp !== undefined ? Boolean(options.hasMusicLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasMusicLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ebony_gloss: {
            body: '#1F232A',
            bodyTrim: '#2B303A',
            brass: '#D4A24C',
            felt: '#B52B3A',
            soundboard: '#C99E64',
            shade: '#275947',
            glow: '#FF9E2C',
            plaqueBg: '#16191F'
        },
        mahogany_classic: {
            body: '#632E1E',
            bodyTrim: '#4A2014',
            brass: '#D8A852',
            felt: '#9E2434',
            soundboard: '#D4AB72',
            shade: '#2D5E4A',
            glow: '#FFB14A',
            plaqueBg: '#3D190F'
        },
        ivory_parlor: {
            body: '#EDE6D8',
            bodyTrim: '#D7CEBC',
            brass: '#CCA04E',
            felt: '#C43848',
            soundboard: '#CFA770',
            shade: '#2F6FD6',
            glow: '#FFE49E',
            plaqueBg: '#D8CFBE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_gloss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pianoW: 1.46 * S,
        pianoH: bodyHeight * S,
        totalD: 0.62 * S,
        zBack: -0.31 * S,
        zKeyFront: 0.31 * S,
        upperD: 0.36 * S,
        zUpperFront: 0.05 * S,
        zUpperCenter: -0.13 * S,
        lowerD: 0.34 * S,
        zLowerFront: 0.03 * S,
        zLowerCenter: -0.14 * S,
        casterH: 0.048 * S,
        plinthH: 0.075 * S,
        keybedY: 0.725 * S,
        keybedThick: 0.058 * S,
        sideWallW: 0.042 * S,
        topLidThick: 0.036 * S,
        keySpanW: 1.24 * S,
        keyDepth: 0.215 * S,
        keyH: 0.026 * S,
        fallboardHingeY: 0.808 * S,
        fallboardDepth: 0.215 * S,
        musicLedgeY: 1.045 * S,
        hasMusicLamp,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45)
    });

    const bodyRough = colorway === 'ebony_gloss' ? 0.22 : (colorway === 'ivory_parlor' ? 0.28 : 0.30);
    const matBody = makeMat('mat_piano_body', 'primary_surface', {
        color: pal.body,
        roughness: bodyRough,
        metalness: 0.04,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.10,
        weathering: 'none'
    });
    const matBodyTrim = makeMat('mat_piano_trim', 'secondary_trim', {
        color: pal.bodyTrim,
        roughness: bodyRough + 0.08,
        metalness: 0.04,
        weathering: 'none'
    });
    const matWood = makeMat('mat_piano_soundboard', 'wood_natural', {
        color: pal.soundboard,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_piano_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_piano_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matIvory = makeMat('mat_piano_ivory', 'secondary_trim', {
        color: '#F8F4E8',
        roughness: 0.34,
        metalness: 0.02
    });
    const matEbonyKey = makeMat('mat_piano_ebony_key', 'secondary_trim', {
        color: '#191C22',
        roughness: 0.42,
        metalness: 0.04
    });
    const matFelt = makeMat('mat_piano_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_piano_paper', 'cloth_accent', {
        color: '#FAF3E0',
        roughness: 0.86,
        metalness: 0.0
    });
    const matShade = makeMat('mat_piano_lamp_shade', 'glass_clear', {
        color: pal.shade,
        roughness: 0.16,
        metalness: 0.08,
        dayEmissive: pal.shade,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_piano_lamp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_piano_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6BD6A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY', w * 0.5, h * 0.44, w - 48);
        ctx.font = '600 18px Georgia, serif';
        ctx.fillText('CONCERT UPRIGHT', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: true });

    const matSheetDecal = makeCanvasDecal('mat_piano_sheet_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FAF3E0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9BDA5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 8);
        ctx.lineTo(w * 0.5, h - 8);
        ctx.stroke();

        ctx.fillStyle = '#2B2620';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOCTURNE IN E-FLAT', w * 0.25, 28, w * 0.44);
        ctx.fillText('OP. 9 NO. 2', w * 0.75, 28, w * 0.44);

        const drawPageStaves = (x0, pageW) => {
            ctx.strokeStyle = '#3B342C';
            ctx.lineWidth = 1.6;
            for (let s = 0; s < 4; s++) {
                const baseY = 52 + s * 48;
                for (let l = 0; l < 5; l++) {
                    ctx.beginPath();
                    ctx.moveTo(x0, baseY + l * 6);
                    ctx.lineTo(x0 + pageW, baseY + l * 6);
                    ctx.stroke();
                }
                for (let m = 1; m <= 2; m++) {
                    const mx = x0 + (pageW / 3) * m;
                    ctx.beginPath();
                    ctx.moveTo(mx, baseY);
                    ctx.lineTo(mx, baseY + 24);
                    ctx.stroke();
                }
                ctx.fillStyle = '#221E1A';
                for (let n = 0; n < 7; n++) {
                    const nx = x0 + 18 + n * ((pageW - 32) / 6);
                    const ny = baseY + ((n * 7 + s * 3) % 5) * 6;
                    ctx.beginPath();
                    ctx.ellipse(nx, ny, 4.5, 3.2, -0.35, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.moveTo(nx + 4, ny);
                    ctx.lineTo(nx + 4, ny - 16);
                    ctx.stroke();
                }
            }
        };
        drawPageStaves(20, w * 0.5 - 38);
        drawPageStaves(w * 0.5 + 18, w * 0.5 - 38);
    }, { width: 512, height: 256, roughness: 0.85, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_gloss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piano_body) matByName.mat_piano_body.color.set(p.body);
        if (matByName.mat_piano_trim) matByName.mat_piano_trim.color.set(p.bodyTrim);
        if (matByName.mat_piano_brass) matByName.mat_piano_brass.color.set(p.brass);
        if (matByName.mat_piano_felt) matByName.mat_piano_felt.color.set(p.felt);
        if (matByName.mat_piano_soundboard) matByName.mat_piano_soundboard.color.set(p.soundboard);
        if (matByName.mat_piano_lamp_shade) {
            matByName.mat_piano_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_piano_lamp_shade, p.shade, 0.06);
            setNightEmissive(matByName.mat_piano_lamp_shade, g, 0.45);
        }
        if (matByName.mat_piano_lamp_glow) {
            matByName.mat_piano_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_piano_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_piano_lamp_glow, g, 1.55);
        }
    });

    // 1. Plinth, Toe Blocks & Brass Casters
    const plinthY = L.casterH + L.plinthH * 0.5;
    const plinthBase = markNamedPart(makeMesh(
        'piano_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pianoW - 0.02 * S, L.plinthH, L.lowerD + 0.04 * S, 0.012 * S, 2, L.smooth)),
        matBody
    ));
    plinthBase.position.set(0, plinthY, L.zLowerCenter + 0.01 * S);
    animGroup.add(plinthBase);

    const toeLen = L.zKeyFront - L.zLowerFront + 0.04 * S;
    const toeCenterZ = L.zLowerFront + toeLen * 0.5 - 0.04 * S;
    const rWheel = 0.022 * S;
    const casterWheelGeo = makeLatheProfile([[0, -0.012 * S], [rWheel, -0.012 * S], [rWheel, 0.012 * S], [0, 0.012 * S]], 12);
    const casterCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.026 * S], [0, 0.026 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const toeX = sgn * (L.pianoW * 0.5 - 0.068 * S);
        const toeBlock = markNamedPart(makeMesh(
            `piano_toe_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.92, toeLen, 0.012 * S, 2, L.smooth)),
            matBody
        ));
        toeBlock.position.set(toeX, L.casterH + L.plinthH * 0.46, toeCenterZ);
        animGroup.add(toeBlock);

        for (const [fTag, cz] of [['f', L.zKeyFront - 0.065 * S], ['b', L.zBack + 0.065 * S]]) {
            const wheel = makeMesh(`piano_caster_wheel_${tag}_${fTag}`, casterWheelGeo, matBrass);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(toeX, rWheel, cz);
            const cap = makeMesh(`piano_caster_cap_${tag}_${fTag}`, casterCapGeo, matBrass);
            cap.position.set(toeX, rWheel * 1.15, cz);
            animGroup.add(wheel, cap);
        }
    }
    casterWheelGeo.dispose();
    casterCapGeo.dispose();

    // 2. Lower Case, Recessed Lower Panel & Brass Pedal Box
    const lowerBotY = L.casterH + L.plinthH - 0.008 * S;
    const lowerTopY = L.keybedY - L.keybedThick * 0.5 + 0.012 * S;
    const lowerH = lowerTopY - lowerBotY;
    const lowerCenterY = lowerBotY + lowerH * 0.5;

    const lowerBody = markNamedPart(makeMesh(
        'piano_lower_case',
        makeRoundedBox(L.pianoW - 0.04 * S, lowerH, L.lowerD - 0.02 * S, 0.012 * S, 2, L.smooth),
        matBody
    ));
    lowerBody.position.set(0, lowerCenterY, L.zLowerCenter);
    animGroup.add(lowerBody);

    const lowerFrontPanel = markNamedPart(makeMesh(
        'piano_lower_front_panel',
        makeRecessedPanel(L.pianoW - 0.14 * S, lowerH - 0.06 * S, 0.036 * S, 0.048 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matBodyTrim
    ));
    lowerFrontPanel.position.set(0, lowerCenterY, L.zLowerFront - 0.004 * S);
    animGroup.add(lowerFrontPanel);

    const pedalPlateW = 0.34 * S;
    const pedalPlateH = 0.11 * S;
    const pedalBox = markNamedPart(makeMesh(
        'piano_pedal_box',
        makeRecessedPanel(pedalPlateW, pedalPlateH, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matBrass
    ));
    pedalBox.position.set(0, lowerBotY + pedalPlateH * 0.5 + 0.012 * S, L.zLowerFront + 0.012 * S);
    animGroup.add(pedalBox);

    const pedalOffsets = [-0.092 * S, 0, 0.092 * S];
    const pedalTags = ['soft', 'muffler', 'sustain'];
    for (let i = 0; i < 3; i++) {
        const px = pedalOffsets[i];
        const py = lowerBotY + 0.056 * S;
        const pedalStem = makeMesh(
            `piano_pedal_${pedalTags[i]}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, 0.115 * S, 0.005 * S, 2, 2.5)),
            matBrass
        );
        pedalStem.position.set(px, py, L.zLowerFront + 0.052 * S);
        pedalStem.rotation.x = 0.14;
        const pedalTip = makeMesh(
            `piano_pedal_pad_${pedalTags[i]}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.046 * S, 0.006 * S, 2, 2.4)),
            matBrass
        );
        pedalTip.position.set(px, py - 0.010 * S, L.zLowerFront + 0.096 * S);
        pedalTip.rotation.x = 0.08;
        animGroup.add(pedalStem, pedalTip);
    }

    // 3. Turned Front Console Legs (Grounded in Toe Blocks -> Keybed Underside)
    const legBotY = L.casterH + L.plinthH * 0.85;
    const legTopY = L.keybedY - L.keybedThick * 0.42;
    const legH = legTopY - legBotY;
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.045 * S],
        [0.024 * S, 0.11 * S],
        [0.028 * S, legH * 0.45],
        [0.034 * S, legH * 0.82],
        [0.040 * S, legH * 0.92],
        [0.038 * S, legH],
        [0, legH]
    ], 14);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.035 * S, 0],
        [0.038 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.pianoW * 0.5 - 0.068 * S);
        const lz = L.zKeyFront - 0.068 * S;
        const leg = markNamedPart(makeMesh(`piano_leg_${tag}`, legGeo, matBody));
        leg.position.set(lx, legBotY, lz);
        const fer = makeMesh(`piano_leg_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(lx, legBotY - 0.002 * S, lz);
        animGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 4. Keybed Shelf, Curved Cheek Blocks & 4-Octave Stylized Keyboard
    const keybedD = L.zKeyFront - L.zBack;
    const keybed = markNamedPart(makeMesh(
        'piano_keybed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pianoW, L.keybedThick, keybedD, 0.014 * S, 2, L.smooth)),
        matBody
    ));
    keybed.position.set(0, L.keybedY, (L.zKeyFront + L.zBack) * 0.5);
    animGroup.add(keybed);

    const keySlip = makeMesh(
        'piano_key_slip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keySpanW + 0.04 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.5)),
        matBodyTrim
    );
    keySlip.position.set(0, L.keybedY + L.keybedThick * 0.5 + 0.008 * S, L.zKeyFront - 0.014 * S);
    animGroup.add(keySlip);

    const cheekPts = [
        [0, 0],
        [0.245 * S, 0],
        [0.245 * S, 0.062 * S],
        [0.185 * S, 0.072 * S],
        [0.095 * S, 0.115 * S],
        [0, 0.135 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.068 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`piano_cheek_${tag}`, cheekGeo, matBody));
        cheek.position.set(sgn * (L.keySpanW * 0.5 + 0.046 * S), L.keybedY + L.keybedThick * 0.45, L.zUpperFront + 0.004 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const keyDeckY = L.keybedY + L.keybedThick * 0.5;
    const feltStrip = markNamedPart(makeMesh(
        'piano_red_felt',
        makeRoundedBox(L.keySpanW + 0.01 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4),
        matFelt
    ));
    feltStrip.position.set(0, keyDeckY + L.keyH + 0.004 * S, L.zUpperFront + 0.018 * S);
    animGroup.add(feltStrip);

    const whiteCount = 28;
    const keyPitch = L.keySpanW / whiteCount;
    const whiteKeyW = keyPitch * 0.90;
    const whiteKeyGeo = makeRoundedBox(whiteKeyW, L.keyH, L.keyDepth, 0.0035 * S, 1, 2.6);
    const blackKeyW = keyPitch * 0.58;
    const blackKeyH = L.keyH * 0.72;
    const blackKeyD = L.keyDepth * 0.60;
    const blackKeyGeo = makeRoundedBox(blackKeyW, blackKeyH, blackKeyD, 0.003 * S, 1, 2.5);
    const keyStartX = -L.keySpanW * 0.5 + keyPitch * 0.5;
    const whiteKeyZ = L.zUpperFront + 0.024 * S + L.keyDepth * 0.5;
    const blackKeyZ = L.zUpperFront + 0.024 * S + blackKeyD * 0.5;

    for (let i = 0; i < whiteCount; i++) {
        const kx = keyStartX + i * keyPitch;
        const wk = makeMesh(`piano_wkey_${i}`, whiteKeyGeo, matIvory);
        wk.position.set(kx, keyDeckY + L.keyH * 0.5, whiteKeyZ);
        animGroup.add(wk);

        const deg = i % 7;
        if (i < whiteCount - 1 && (deg === 0 || deg === 1 || deg === 3 || deg === 4 || deg === 5)) {
            const bk = makeMesh(`piano_bkey_${i}`, blackKeyGeo, matEbonyKey);
            bk.position.set(kx + keyPitch * 0.5, keyDeckY + L.keyH + blackKeyH * 0.42, blackKeyZ);
            animGroup.add(bk);
        }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // 5. Upper Case, Recessed Acoustic Harp Cavity & Side Panels
    const upperBotY = L.keybedY + L.keybedThick * 0.42;
    const upperTopY = L.pianoH - L.topLidThick;
    const upperH = upperTopY - upperBotY;
    const upperCenterY = upperBotY + upperH * 0.5;
    const harpCavityDepth = 0.14 * S;

    const upperCase = markNamedPart(makeMesh(
        'piano_upper_case',
        makeRecessedPanel(L.pianoW - 0.02 * S, upperH, L.upperD, 0.048 * S, harpCavityDepth, 0.010 * S, { upAxis: '+y' }),
        matBody
    ));
    upperCase.position.set(0, upperCenterY, L.zUpperCenter);
    animGroup.add(upperCase);

    const upperFrontPanel = markNamedPart(makeMesh(
        'piano_upper_front_panel',
        makeRecessedPanel(L.pianoW - 0.14 * S, upperH - 0.07 * S, 0.032 * S, 0.044 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matBodyTrim
    ));
    upperFrontPanel.position.set(0, upperCenterY + 0.01 * S, L.zUpperFront + 0.002 * S);
    animGroup.add(upperFrontPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideMolding = makeMesh(
            `piano_side_molding_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, upperH + lowerH + 0.02 * S, L.upperD - 0.04 * S, 0.008 * S, 2, 2.5)),
            matBodyTrim
        );
        sideMolding.position.set(sgn * (L.pianoW * 0.5 - 0.006 * S), lowerBotY + (upperTopY - lowerBotY) * 0.5, L.zUpperCenter);
        animGroup.add(sideMolding);
    }

    // Interior Acoustic Harp Frame, Tuning Pins & Brass Strings (visible when top lid opens)
    const harpTopY = upperTopY - 0.028 * S;
    const harpPlate = markNamedPart(makeMesh(
        'piano_harp_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pianoW - 0.16 * S, 0.028 * S, L.upperD - 0.14 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    harpPlate.position.set(0, upperTopY - harpCavityDepth + 0.018 * S, L.zUpperCenter);
    animGroup.add(harpPlate);

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.036 * S, 6);
    for (let i = 0; i < 12; i++) {
        const u = i / 11;
        const px = (-0.56 + u * 1.12) * S;
        const pin = makeMesh(`piano_tuning_pin_${i}`, pinGeo, matDarkMetal, false);
        pin.position.set(px, harpTopY - 0.045 * S, L.zUpperCenter + 0.055 * S);
        pin.rotation.x = 0.25;
        animGroup.add(pin);

        makeStrutBetween(
            `piano_harp_string_${i}`,
            [px, harpTopY - 0.04 * S, L.zUpperCenter + 0.045 * S],
            [px - 0.06 * S, upperTopY - harpCavityDepth + 0.02 * S, L.zUpperCenter - 0.055 * S],
            0.003 * S,
            matBrass,
            { parent: animGroup, embed: 0.006 * S, radialSeg: 6, shadow: false }
        );
    }
    pinGeo.dispose();

    const hammerRail = makeMesh(
        'piano_hammer_rail',
        makeRoundedBox(L.pianoW - 0.18 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4),
        matFelt
    );
    hammerRail.position.set(0, harpTopY - 0.055 * S, L.zUpperCenter - 0.03 * S);
    animGroup.add(hammerRail);

    // 6. Back 3/4 Acoustic Soundboard, Structural Back-Posts & Stage Handles
    const backRecessH = upperTopY - lowerBotY - 0.08 * S;
    const backRecessY = lowerBotY + (upperTopY - lowerBotY) * 0.5;
    const backSoundboard = markNamedPart(makeMesh(
        'piano_back_soundboard',
        makeRecessedPanel(L.pianoW - 0.10 * S, backRecessH, 0.038 * S, 0.045 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    backSoundboard.position.set(0, backRecessY, L.zBack + 0.006 * S);
    animGroup.add(backSoundboard);

    const postCount = 5;
    for (let i = 0; i < postCount; i++) {
        const u = i / (postCount - 1);
        const bx = (-0.58 + u * 1.16) * S;
        const post = makeMesh(
            `piano_back_post_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, backRecessH - 0.04 * S, 0.042 * S, 0.008 * S, 1, 2.5)),
            matWood
        );
        post.position.set(bx, backRecessY, L.zBack + 0.008 * S);
        animGroup.add(post);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * 0.42 * S;
        const hy = L.keybedY + 0.10 * S;
        const handlePlate = makeMesh(
            `piano_back_handle_plate_${tag}`,
            makeRoundedBox(0.11 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        handlePlate.position.set(hx, hy, L.zBack - 0.008 * S);
        const handleBar = makeMesh(
            `piano_back_handle_bar_${tag}`,
            makeRoundedBox(0.086 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        handleBar.position.set(hx, hy, L.zBack - 0.022 * S);
        animGroup.add(handlePlate, handleBar);
    }

    // 7. Articulated Top Acoustic Lid (lid_pivot at upper-rear rim Z <= 0)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, upperTopY, L.zBack + 0.012 * S], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-36, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenAngle = -openAmount * 0.44;
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [lidOpenAngle, 0, 0] });

    const lidD = L.upperD + 0.045 * S;
    const lidMesh = markNamedPart(makeMesh(
        'piano_top_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pianoW + 0.035 * S, L.topLidThick, lidD, 0.012 * S, 2, L.smooth)),
        matBody
    ));
    lidMesh.position.set(0, L.topLidThick * 0.5, lidD * 0.5 - 0.012 * S);
    lidOff.add(lidMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(
            `piano_lid_hinge_${tag}`,
            makeRoundedBox(0.068 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4),
            matBrass
        );
        hingeKnuckle.position.set(sgn * (L.pianoW * 0.36), 0, -0.006 * S);
        lidPivot.add(hingeKnuckle);
    }

    // 8. Articulated Fallboard / Key Cover (fallboard_pivot)
    const fallboardPivot = markNamedPart(mountPivotAtLocal('fallboard_pivot', animGroup, [0, L.fallboardHingeY, L.zUpperFront + 0.010 * S], {
        role: 'fallboard_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-92, 0] },
        defaultOpenRatio: openAmount
    }));
    const fallboardOpenAngle = -openAmount * 1.50;
    const fallboardOff = makeOffsetGroup(fallboardPivot, 'fallboard_open_offset', { rot: [fallboardOpenAngle, 0, 0] });

    const fallboardMain = markNamedPart(makeMesh(
        'piano_fallboard_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keySpanW + 0.016 * S, 0.026 * S, L.fallboardDepth, 0.008 * S, 2, L.smooth)),
        matBody
    ));
    fallboardMain.position.set(0, 0.008 * S, L.fallboardDepth * 0.5);
    const fallboardLip = makeMesh(
        'piano_fallboard_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keySpanW + 0.016 * S, 0.044 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matBody
    );
    fallboardLip.position.set(0, -0.012 * S, L.fallboardDepth - 0.006 * S);
    const fallboardKnob = makeMesh(
        'piano_fallboard_lock',
        makeRoundedBox(0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matBrass
    );
    fallboardKnob.position.set(0, -0.018 * S, L.fallboardDepth + 0.008 * S);
    fallboardOff.add(fallboardMain, fallboardLip, fallboardKnob);

    mountSurfaceDecal('piano_brand_plaque', fallboardMain, matBrandDecal, [0.24 * S, 0.06 * S], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, -0.02 * S]
    });

    // 9. Music Desk Ledge & Optional Brass Piano Lamp + Sheet Music Book
    const musicLedge = markNamedPart(makeMesh(
        'piano_music_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.5)),
        matBody
    ));
    musicLedge.position.set(0, L.musicLedgeY, L.zUpperFront + 0.038 * S);
    animGroup.add(musicLedge);

    for (const sgn of [-1, 1]) {
        const clip = makeMesh(
            `piano_page_clip_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.4),
            matBrass
        );
        clip.position.set(sgn * 0.24 * S, L.musicLedgeY + 0.024 * S, L.zUpperFront + 0.056 * S);
        animGroup.add(clip);
    }

    if (L.hasMusicLamp) {
        const sheetW = 0.42 * S;
        const sheetH = 0.22 * S;
        const sheetBook = markNamedPart(makeMesh(
            'piano_sheet_book',
            makeRoundedBox(sheetW, sheetH, 0.014 * S, 0.004 * S, 1, 2.6),
            matPaper
        ));
        sheetBook.position.set(0, L.musicLedgeY + sheetH * 0.48 + 0.008 * S, L.zUpperFront + 0.032 * S);
        sheetBook.rotation.x = -0.14;
        animGroup.add(sheetBook);

        mountSurfaceDecal('piano_sheet_music_decal', sheetBook, matSheetDecal, [sheetW * 0.94, sheetH * 0.92], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const lampY = Math.min(L.musicLedgeY + 0.02 * S, upperTopY - 0.14 * S);
        const lampMountX = 0.46 * S;
        const lampMountZ = L.zUpperFront + 0.024 * S;

        const sconceBase = markNamedPart(makeMesh(
            'piano_lamp_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.034 * S, 0.008 * S, 2, 2.5)),
            matBrass
        ));
        sconceBase.position.set(lampMountX, lampY, lampMountZ);
        animGroup.add(sconceBase);

        const elbowPos = [lampMountX, lampY + 0.075 * S, lampMountZ + 0.065 * S];
        const shadeCenter = [lampMountX - 0.14 * S, lampY + 0.085 * S, lampMountZ + 0.115 * S];
        makeStrutBetween('piano_lamp_arm_a', [lampMountX, lampY, lampMountZ], elbowPos, 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('piano_lamp_arm_b', elbowPos, shadeCenter, 0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

        const shadeW = 0.24 * S;
        const lampShade = markNamedPart(makeMesh(
            'piano_lamp_shade',
            bakeConvexEdgeHighlight(makeRoundedBox(shadeW, 0.044 * S, 0.058 * S, 0.016 * S, 2, 2.4)),
            matShade
        ));
        lampShade.position.set(shadeCenter[0], shadeCenter[1], shadeCenter[2]);
        lampShade.rotation.x = 0.32;

        const lampBulb = makeMesh(
            'piano_lamp_diffuser',
            makeRoundedBox(shadeW * 0.84, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.4),
            matGlow,
            false
        );
        lampBulb.position.set(shadeCenter[0], shadeCenter[1] - 0.018 * S, shadeCenter[2] + 0.004 * S);
        lampBulb.rotation.x = 0.32;
        animGroup.add(lampShade, lampBulb);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.keybedY + L.keybedThick * 0.5 + L.keyH, L.zKeyFront - 0.11 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('seat_point', animGroup, [0, 0.48 * S, L.zKeyFront + 0.34 * S], [0, Math.PI, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('top_stack', lidOff, [0, L.topLidThick, L.upperD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, upperTopY - harpCavityDepth * 0.5, L.zUpperCenter], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_piano_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.pianoH * 0.5, L.zUpperCenter],
        halfExtents: [L.pianoW * 0.5, L.pianoH * 0.5, L.upperD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_piano_keybed',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.keybedY + 0.03 * S, L.zUpperFront + (L.zKeyFront - L.zUpperFront) * 0.5],
        halfExtents: [L.pianoW * 0.5, 0.08 * S, (L.zKeyFront - L.zUpperFront) * 0.5],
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