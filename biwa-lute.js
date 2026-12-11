// Asset: biwa_lute | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese pear-shaped biwa lute displayed on a lacquered biwa-tate stand with optional bachi plectrum.
// Supports 4-string Satsuma and 5-string Chikuzen builds, urushi/mulberry/ebony colorways, and stage uplight night mode.

export const meta = {
    id: 'biwa_lute',
    name: 'Biwa Lute',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['musical_instrument', 'stage_display', 'cultural_prop'],
    sceneTags: ['biwa', 'lute', 'music', 'japanese', 'instrument', 'stage', 'wood', 'lacquer', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'urushi_crimson',
            options: ['urushi_crimson', 'mulberry_gold', 'ebony_moon']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bodyWidth: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.88,
            max: 1.14,
            step: 0.06
        },
        stringCount: {
            type: 'select',
            group: 'structure',
            default: '4_satsuma',
            options: ['4_satsuma', '5_chikuzen']
        },
        hasBachi: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Crimson Urushi Satsuma Biwa',
            values: { colorway: 'urushi_crimson', accentColor: '', bodyWidth: 1.0, stringCount: '4_satsuma', hasBachi: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mulberry Biwa',
            values: { colorway: 'mulberry_gold', accentColor: '', bodyWidth: 0.88, stringCount: '4_satsuma', hasBachi: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 5-String Concert Biwa',
            values: { colorway: 'urushi_crimson', accentColor: '', bodyWidth: 1.14, stringCount: '5_chikuzen', hasBachi: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Stage Showcase',
            values: { colorway: 'ebony_moon', accentColor: '#FF9E2C', bodyWidth: 1.06, stringCount: '5_chikuzen', hasBachi: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slender Chikuzen Recital',
            values: { colorway: 'mulberry_gold', accentColor: '#00E5FF', bodyWidth: 0.94, stringCount: '5_chikuzen', hasBachi: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['koto_harp_stand', 'taiko_drum_frame', 'shamisen_display', 'kabuki_stage_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urushi_crimson', 'mulberry_gold', 'ebony_moon'], 'urushi_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.14, 1.0);
    const stringCount = pick(options.stringCount, ['4_satsuma', '5_chikuzen'], '4_satsuma');
    const hasBachi = options.hasBachi !== undefined ? Boolean(options.hasBachi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, stringCount, hasBachi, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        urushi_crimson: {
            soundboard: '#D4A56A',
            lacquer: '#6E1E24',
            darkWood: '#3A2318',
            brass: '#D8A84E',
            ivory: '#F4EBD9',
            silk: '#B8303E',
            standWood: '#2A1D1B',
            guardBg: '#5C161D',
            guardInk: '#E3B95B',
            glow: '#FF9E2C'
        },
        mulberry_gold: {
            soundboard: '#DFB982',
            lacquer: '#8B5228',
            darkWood: '#4B2F1B',
            brass: '#DFB459',
            ivory: '#F7EFE0',
            silk: '#2C5C7A',
            standWood: '#4A2E1C',
            guardBg: '#233F56',
            guardInk: '#E8C56B',
            glow: '#FFB84D'
        },
        ebony_moon: {
            soundboard: '#C9A276',
            lacquer: '#23262F',
            darkWood: '#1B1D24',
            brass: '#D4B062',
            ivory: '#EDE6D8',
            silk: '#7E2B42',
            standWood: '#1E2028',
            guardBg: '#1D2230',
            guardInk: '#D8B86A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urushi_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const nStrings = stringCount === '5_chikuzen' ? 5 : 4;

    const L = strictLayout({
        S,
        nStrings,
        bodyH: 0.56 * S,
        bodyW: 0.34 * bodyWidth * S,
        bodyHalfW: 0.17 * bodyWidth * S,
        bowlDepth: 0.105 * S,
        frontZ: 0.022 * S,
        neckH: 0.24 * S,
        neckWBot: 0.064 * S,
        neckWTop: 0.046 * S,
        neckD: 0.036 * S,
        pegboxLen: 0.175 * S,
        pegboxW: 0.052 * S,
        pegboxD: 0.044 * S,
        tiltRad: -0.145,
        biwaBaseY: 0.135 * S,
        biwaBaseZ: 0.022 * S,
        standW: 0.42 * S,
        standD: 0.28 * S,
        plinthH: 0.044 * S,
        footH: 0.034 * S,
        uprightX: 0.132 * S,
        uprightZ: -0.052 * S,
        uprightH: 0.72 * S,
        cradleY: 0.165 * S,
        yokeY: 0.71 * S,
        rString: 0.0022 * S
    });

    const matSoundboard = makeMat('mat_biwa_soundboard', 'wood_natural', {
        color: pal.soundboard,
        roughness: 0.70,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matLacquer = makeMat('mat_biwa_lacquer', 'primary_surface', {
        color: pal.lacquer,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.45,
        clearcoatRoughness: 0.22
    });
    const matDarkWood = makeMat('mat_biwa_darkwood', 'secondary_trim', {
        color: pal.darkWood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matStand = makeMat('mat_biwa_stand', 'wood_natural', {
        color: pal.standWood,
        roughness: 0.56,
        metalness: 0.04
    });
    const matBrass = makeMat('mat_biwa_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_biwa_ivory', 'stone_mineral', {
        color: pal.ivory,
        roughness: 0.44,
        metalness: 0.02
    });
    const matSilk = makeMat('mat_biwa_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_biwa_string', 'metal_hardware', {
        color: '#F2E5C6',
        roughness: 0.36,
        metalness: 0.44,
        hdrMetalness: 0.72
    });
    const matGlow = makeMat('mat_biwa_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBachigawaDecal = makeCanvasDecal('mat_bachigawa_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.guardBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.guardInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        const stepX = 64;
        const stepY = 34;
        for (let row = 0; row < 9; row++) {
            const cy = 28 + row * stepY;
            const xOff = (row % 2) * (stepX * 0.5);
            for (let col = -1; col < 10; col++) {
                const cx = col * stepX + xOff;
                for (let r = 28; r >= 10; r -= 9) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, Math.PI, 0, false);
                    ctx.strokeStyle = r === 28 ? pal.guardInk : 'rgba(232,197,107,0.55)';
                    ctx.lineWidth = r === 28 ? 2.4 : 1.5;
                    ctx.stroke();
                }
            }
        }

        const mx = w * 0.5;
        const my = h * 0.5;
        ctx.beginPath();
        ctx.arc(mx, my, 52, 0, Math.PI * 2);
        ctx.fillStyle = pal.guardBg;
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = pal.guardInk;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mx, my, 38, 0, Math.PI * 2);
        ctx.lineWidth = 2.5;
        ctx.stroke();

        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(mx + Math.cos(a) * 18, my + Math.sin(a) * 18, 12, 6, a, 0, Math.PI * 2);
            ctx.fillStyle = pal.guardInk;
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(mx, my, 8, 0, Math.PI * 2);
        ctx.fillStyle = pal.guardBg;
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16, transparent: false });

    const matBackCrestDecal = makeCanvasDecal('mat_back_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);

        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.strokeStyle = pal.guardInk;
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.lineWidth = 4;
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18, w * 0.11, h * 0.05, a, 0, Math.PI * 2);
            ctx.fillStyle = pal.guardInk;
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fillStyle = pal.lacquer;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urushi_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_biwa_soundboard) matByName.mat_biwa_soundboard.color.set(p.soundboard);
        if (matByName.mat_biwa_lacquer) matByName.mat_biwa_lacquer.color.set(p.lacquer);
        if (matByName.mat_biwa_darkwood) matByName.mat_biwa_darkwood.color.set(p.darkWood);
        if (matByName.mat_biwa_stand) matByName.mat_biwa_stand.color.set(p.standWood);
        if (matByName.mat_biwa_brass) matByName.mat_biwa_brass.color.set(p.brass);
        if (matByName.mat_biwa_ivory) matByName.mat_biwa_ivory.color.set(p.ivory);
        if (matByName.mat_biwa_silk) matByName.mat_biwa_silk.color.set(p.silk);
        if (matByName.mat_biwa_glow) {
            matByName.mat_biwa_glow.color.set(g);
            setDayEmissive(matByName.mat_biwa_glow, g, 0.16);
            setNightEmissive(matByName.mat_biwa_glow, g, 1.55);
        }
    });

    // ---- 1. Traditional Lacquered Display Stand (biwa_tate) ----
    const standGroup = makeGroup('biwa_stand_group');
    animGroup.add(standGroup);

    const footPts = [
        [-L.standD * 0.50, 0],
        [L.standD * 0.50, 0],
        [L.standD * 0.44, L.footH],
        [-L.standD * 0.44, L.footH]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, 0.044 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matStand));
        foot.position.set(sgn * (L.standW * 0.38), 0, 0);
        standGroup.add(foot);
    }
    footGeo.dispose();

    const plinthY = L.footH + L.plinthH * 0.5 - 0.006 * S;
    const plinth = markNamedPart(makeMesh(
        'stand_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.plinthH, L.standD * 0.86, 0.010 * S, 2, 2.5)),
        matStand
    ));
    plinth.position.set(0, plinthY, 0);
    standGroup.add(plinth);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthH + 0.008 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cap = makeMesh(`stand_corner_brass_${tag}`, cornerGeo, matBrass);
            cap.position.set(sx * (L.standW * 0.5 - 0.012 * S), plinthY, sz * (L.standD * 0.43 - 0.012 * S));
            standGroup.add(cap);
        }
    }
    cornerGeo.dispose();

    const lampBezelGeo = makeLatheProfile([[0.020 * S, 0], [0.022 * S, 0.009 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const lampLensGeo = makeLatheProfile([[0.014 * S, 0], [0.014 * S, 0.007 * S], [0, 0.010 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.standW * 0.34);
        const lz = L.standD * 0.32;
        const ly = plinthY + L.plinthH * 0.5 - 0.002 * S;
        const bezel = makeMesh(`stand_uplight_bezel_${tag}`, lampBezelGeo, matBrass);
        bezel.position.set(lx, ly, lz);
        const lens = makeMesh(`stand_uplight_lens_${tag}`, lampLensGeo, matGlow, false);
        lens.position.set(lx, ly + 0.006 * S, lz);
        standGroup.add(bezel, lens);
    }
    lampBezelGeo.dispose();
    lampLensGeo.dispose();

    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.uprightH, 0.032 * S, 0.006 * S, 2, 2.5));
    const capFinialGeo = makeLatheProfile([[0.020 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.026 * S], [0, 0.030 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matStand));
        post.position.set(sgn * L.uprightX, L.footH + L.uprightH * 0.5, L.uprightZ);
        const finial = makeMesh(`stand_finial_${tag}`, capFinialGeo, matBrass);
        finial.position.set(sgn * L.uprightX, L.footH + L.uprightH - 0.002 * S, L.uprightZ);
        standGroup.add(post, finial);
    }
    uprightGeo.dispose();
    capFinialGeo.dispose();

    const lowerBar = makeMesh('stand_stretcher_lower', makeRoundedBox(L.uprightX * 2.15, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.5), matStand);
    lowerBar.position.set(0, L.cradleY, L.uprightZ);
    const midBar = makeMesh('stand_stretcher_mid', makeRoundedBox(L.uprightX * 2.12, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.5), matStand);
    midBar.position.set(0, L.yokeY * 0.62, L.uprightZ);
    const rearBrace = makeMesh('stand_rear_plaque', makeRecessedPanel(L.uprightX * 1.85, 0.14 * S, 0.024 * S, 0.016 * S, 0.008 * S, 0.004 * S), matStand);
    rearBrace.rotation.y = Math.PI;
    rearBrace.position.set(0, L.yokeY * 0.62, L.uprightZ - 0.006 * S);
    const upperBar = markNamedPart(makeMesh('stand_yoke_bar', makeRoundedBox(L.uprightX * 2.18, 0.032 * S, 0.030 * S, 0.006 * S, 2, 2.5), matStand));
    upperBar.position.set(0, L.yokeY, L.uprightZ);
    standGroup.add(lowerBar, midBar, rearBrace, upperBar);

    const cradleArmGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.135 * S, 0.006 * S, 2, 2.4);
    const cradlePadGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.105 * S, 0.007 * S, 2, 2.3);
    const cradleHookGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.bodyHalfW * 0.56);
        const arm = makeMesh(`stand_cradle_arm_${tag}`, cradleArmGeo, matStand);
        arm.position.set(cx, L.cradleY, L.uprightZ + 0.062 * S);
        const pad = makeMesh(`stand_cradle_pad_${tag}`, cradlePadGeo, matSilk);
        pad.position.set(cx, L.cradleY + 0.014 * S, L.uprightZ + 0.068 * S);
        const hook = makeMesh(`stand_cradle_hook_${tag}`, cradleHookGeo, matStand);
        hook.position.set(cx, L.cradleY + 0.018 * S, L.uprightZ + 0.122 * S);
        standGroup.add(arm, pad, hook);
    }
    cradleArmGeo.dispose();
    cradlePadGeo.dispose();
    cradleHookGeo.dispose();

    const neckCradlePad = makeMesh('stand_neck_pad', makeRoundedBox(0.088 * S, 0.036 * S, 0.042 * S, 0.010 * S, 2, 2.3), matSilk);
    neckCradlePad.position.set(0, L.yokeY, L.uprightZ + 0.012 * S);
    const neckCollarBrass = makeMesh('stand_yoke_brass', makeRoundedBox(0.11 * S, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.5), matBrass);
    neckCollarBrass.position.set(0, L.yokeY - 0.018 * S, L.uprightZ);
    standGroup.add(neckCradlePad, neckCollarBrass);

    // ---- 2. Biwa Lute Assembly (Tilted Gently Backward in Stand) ----
    const biwaGroup = makeGroup('biwa_instrument_group');
    biwaGroup.position.set(0, L.biwaBaseY, L.biwaBaseZ);
    biwaGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(biwaGroup);

    const bowlProfile = [];
    const nProf = 20;
    for (let i = 0; i < nProf; i++) {
        const ang = (i / nProf) * Math.PI * 2;
        const u = Math.cos(ang);
        const s = Math.sin(ang);
        const v = s >= 0 ? (0.16 + 0.05 * s) : (0.16 + 0.84 * s);
        bowlProfile.push([u, v]);
    }

    const pearCurve = [
        [0.00, 0.03, 0.14],
        [0.05, 0.54, 0.56],
        [0.14, 0.84, 0.86],
        [0.28, 1.00, 1.00],
        [0.44, 0.96, 0.96],
        [0.62, 0.78, 0.82],
        [0.78, 0.52, 0.64],
        [0.92, 0.28, 0.44],
        [1.00, 0.19, 0.34]
    ];
    const bodyStations = pearCurve.map(([t, wx, dz]) => ({
        t,
        profile: bowlProfile,
        scaleX: L.bodyHalfW * wx,
        scaleY: L.bowlDepth * dz
    }));

    const bodyLoftGeo = makeLoftSurface(
        [[0, 0, 0], [0, L.bodyH, 0]],
        bodyStations,
        { tubularSeg: 24, radialSeg: nProf, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const bodyBowl = markNamedPart(makeMesh('biwa_body_bowl', bodyLoftGeo, matLacquer));
    biwaGroup.add(bodyBowl);

    const soundboardPts = [];
    const boardCurve = [
        [0.02, 0.14],
        [0.08, 0.62],
        [0.18, 0.88],
        [0.30, 0.96],
        [0.46, 0.91],
        [0.64, 0.72],
        [0.80, 0.46],
        [0.94, 0.24],
        [0.99, 0.16]
    ];
    for (let i = 0; i < boardCurve.length; i++) {
        soundboardPts.push([L.bodyHalfW * boardCurve[i][1], L.bodyH * boardCurve[i][0]]);
    }
    for (let i = boardCurve.length - 1; i >= 0; i--) {
        soundboardPts.push([-L.bodyHalfW * boardCurve[i][1], L.bodyH * boardCurve[i][0]]);
    }
    const soundboardGeo = makeBeveledExtrude(soundboardPts, 0.014 * S, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.010 * S,
        bevelSegments: 2
    });
    const soundboard = markNamedPart(makeMesh('biwa_soundboard', soundboardGeo, matSoundboard));
    soundboard.position.set(0, 0, L.frontZ - 0.003 * S);
    biwaGroup.add(soundboard);

    const endpin = makeMesh(
        'biwa_endpin',
        makeLatheProfile([[0.010 * S, 0], [0.012 * S, 0.014 * S], [0.007 * S, 0.024 * S], [0, 0.026 * S]], 10),
        matBrass
    );
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, 0.006 * S, -0.015 * S);
    biwaGroup.add(endpin);

    // Back decorative spine rib & circular kamon medallion for back_34 polish
    const backSpine = makeMesh('biwa_back_spine', makeRoundedBox(0.016 * S, L.bodyH * 0.78, 0.016 * S, 0.005 * S, 1, 2.4), matDarkWood);
    backSpine.position.set(0, L.bodyH * 0.46, -L.bowlDepth * 0.72);
    biwaGroup.add(backSpine);

    mountSurfaceDecal('biwa_back_crest_decal', bodyBowl, matBackCrestDecal, [0.12 * S, 0.12 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, -0.04 * S]
    });

    // Crescent-moon soundholes (hangetsu)
    const crescentPts = [
        [0, 0.018 * S],
        [0.013 * S, 0.012 * S],
        [0.018 * S, 0],
        [0.013 * S, -0.012 * S],
        [0, -0.018 * S],
        [0.007 * S, -0.008 * S],
        [0.009 * S, 0],
        [0.007 * S, 0.008 * S]
    ];
    const crescentGeo = makeBeveledExtrude(crescentPts, 0.007 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 });
    const crescentRimGeo = makeBeveledExtrude(crescentPts, 0.004 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hole = makeMesh(`biwa_crescent_${tag}`, crescentGeo, matDarkWood);
        hole.position.set(sgn * (L.bodyHalfW * 0.44), L.bodyH * 0.67, L.frontZ + 0.004 * S);
        hole.rotation.z = sgn > 0 ? 0.35 : Math.PI - 0.35;
        const rim = makeMesh(`biwa_crescent_rim_${tag}`, crescentRimGeo, matIvory);
        rim.position.set(sgn * (L.bodyHalfW * 0.44), L.bodyH * 0.67, L.frontZ + 0.006 * S);
        rim.rotation.z = hole.rotation.z;
        rim.scale.set(1.16, 1.16, 1.0);
        biwaGroup.add(hole, rim);
    }
    crescentGeo.dispose();
    crescentRimGeo.dispose();

    // Decorative plectrum guard (bachigawa) + 512px Japanese seigaiha decal
    const guardW = L.bodyW * 0.78;
    const guardH = L.bodyH * 0.24;
    const guardY = L.bodyH * 0.35;
    const guardPlate = markNamedPart(makeMesh(
        'biwa_bachigawa_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(guardW, guardH, 0.009 * S, 0.004 * S, 2, 2.5)),
        matDarkWood
    ));
    guardPlate.position.set(0, guardY, L.frontZ + 0.007 * S);
    biwaGroup.add(guardPlate);

    mountSurfaceDecal('biwa_bachigawa_decal', guardPlate, matBachigawaDecal, [guardW * 0.94, guardH * 0.90], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0035,
        conformToSurface: false
    });

    // Sculpted tailpiece (fukuju) + ivory saddle + string anchor pins
    const tailY = L.bodyH * 0.135;
    const tailW = 0.088 * S;
    const tailH = 0.044 * S;
    const tailD = 0.026 * S;
    const tailpiece = markNamedPart(makeMesh(
        'biwa_tailpiece',
        bakeConvexEdgeHighlight(makeRoundedBox(tailW, tailH, tailD, 0.007 * S, 2, 2.4, 0.88)),
        matDarkWood
    ));
    tailpiece.position.set(0, tailY, L.frontZ + tailD * 0.44);
    const saddle = makeMesh('biwa_saddle_ivory', makeRoundedBox(tailW * 0.82, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIvory);
    saddle.position.set(0, tailY + tailH * 0.34, L.frontZ + tailD * 0.84);
    biwaGroup.add(tailpiece, saddle);

    // ---- 3. Short Neck (kubi), Raised Frets (ju), Bent-Back Pegbox (ebi-o) & Pegs ----
    const neckStartY = L.bodyH - 0.032 * S;
    const neckTotalH = L.neckH + 0.032 * S;
    const neck = markNamedPart(makeMesh(
        'biwa_neck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBot, neckTotalH, L.neckD, 0.010 * S, 2, 2.4, L.neckWTop / L.neckWBot)),
        matDarkWood
    ));
    neck.position.set(0, neckStartY + neckTotalH * 0.5, L.frontZ - L.neckD * 0.45);
    biwaGroup.add(neck);

    const neckTopY = L.bodyH + L.neckH;
    const fretBaseZ = L.frontZ + 0.005 * S;
    const fretStartY = L.bodyH + 0.018 * S;
    const fretSpanY = L.neckH - 0.052 * S;
    for (let i = 0; i < L.nStrings; i++) {
        const frac = L.nStrings > 1 ? i / (L.nStrings - 1) : 0.5;
        const fy = fretStartY + frac * fretSpanY;
        const fw = L.neckWBot * (1.0 - frac * 0.24) + 0.012 * S;
        const fd = (0.022 - frac * 0.004) * S;
        const fret = makeMesh(
            `biwa_fret_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.014 * S, fd, 0.003 * S, 1, 2.4, 0.72)),
            matDarkWood
        );
        fret.position.set(0, fy, fretBaseZ + fd * 0.42);
        const cap = makeMesh(
            `biwa_fret_cap_${i + 1}`,
            makeRoundedBox(fw * 0.86, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5),
            matIvory
        );
        cap.position.set(0, fy, fretBaseZ + fd * 0.88);
        biwaGroup.add(fret, cap);
    }

    const nut = makeMesh('biwa_upper_nut', makeRoundedBox(L.neckWTop * 1.12, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matIvory);
    nut.position.set(0, neckTopY - 0.006 * S, L.frontZ + 0.009 * S);
    biwaGroup.add(nut);

    // Bent-back pegbox (ebi-o)
    const pegboxGroup = makeGroup('biwa_pegbox_group');
    pegboxGroup.position.set(0, neckTopY - 0.008 * S, L.frontZ - 0.012 * S);
    pegboxGroup.rotation.set(-1.18, 0, 0);
    biwaGroup.add(pegboxGroup);

    const pegboxBody = markNamedPart(makeMesh(
        'biwa_pegbox_housing',
        makeRecessedPanel(L.pegboxW, L.pegboxLen, L.pegboxD, 0.011 * S, L.pegboxD * 0.58, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    pegboxBody.position.set(0, L.pegboxLen * 0.46, 0);
    const pegboxCap = makeMesh(
        'biwa_pegbox_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pegboxW * 1.24, 0.032 * S, L.pegboxD * 1.15, 0.009 * S, 2, 2.3)),
        matLacquer
    );
    pegboxCap.position.set(0, L.pegboxLen * 0.96, 0);
    const pegboxCrestBrass = makeMesh(
        'biwa_pegbox_brass_trim',
        makeRoundedBox(L.pegboxW * 1.32, 0.012 * S, L.pegboxD * 1.22, 0.004 * S, 1, 2.5),
        matBrass
    );
    pegboxCrestBrass.position.set(0, L.pegboxLen * 0.92, 0);
    pegboxGroup.add(pegboxBody, pegboxCap, pegboxCrestBrass);

    // Large turned wooden tuning pegs (tenju)
    const pegGeo = makeLatheProfile([
        [0, 0],
        [0.0055 * S, 0],
        [0.0065 * S, 0.038 * S],
        [0.011 * S, 0.056 * S],
        [0.0155 * S, 0.088 * S],
        [0.0135 * S, 0.104 * S],
        [0, 0.108 * S]
    ], 10);
    const pegTipGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.006 * S, 0.008 * S], [0, 0.010 * S]], 8);

    const pegAnchorInBiwa = [];
    for (let i = 0; i < L.nStrings; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const frac = (i + 0.65) / (L.nStrings + 0.4);
        const py = L.pegboxLen * (0.18 + frac * 0.66);

        const peg = markNamedPart(makeMesh(`biwa_peg_${i + 1}`, pegGeo, matDarkWood));
        peg.position.set(sgn * (L.pegboxW * 0.22), py, 0);
        peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const tip = makeMesh(`biwa_peg_tip_${i + 1}`, pegTipGeo, matIvory);
        tip.position.set(sgn * (L.pegboxW * 0.22 + 0.104 * S), py, 0);
        tip.rotation.z = peg.rotation.z;
        pegboxGroup.add(peg, tip);

        const localAnchor = new THREE.Vector3(0, py, 0.004 * S);
        localAnchor.applyEuler(pegboxGroup.rotation);
        localAnchor.add(pegboxGroup.position);
        pegAnchorInBiwa.push([localAnchor.x, localAnchor.y, localAnchor.z]);
    }
    pegGeo.dispose();
    pegTipGeo.dispose();

    // Taut silk strings (ito) from tailpiece -> frets -> nut -> pegbox
    const pinGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (let i = 0; i < L.nStrings; i++) {
        const frac = L.nStrings > 1 ? (i / (L.nStrings - 1)) - 0.5 : 0;
        const xBot = frac * (tailW * 0.62);
        const xTop = frac * (L.neckWTop * 0.56);
        const pBot = [xBot, tailY + tailH * 0.34, L.frontZ + tailD * 0.88];
        const pNut = [xTop, neckTopY - 0.006 * S, L.frontZ + 0.019 * S];

        const pin = makeMesh(`biwa_string_pin_${i + 1}`, pinGeo, matBrass);
        pin.position.set(xBot, tailY + tailH * 0.12, L.frontZ + tailD * 0.86);
        biwaGroup.add(pin);

        makeStrutBetween(`biwa_string_${i + 1}`, pBot, pNut, L.rString, matString, {
            parent: biwaGroup,
            embed: 0.003 * S,
            radialSeg: 6,
            shadow: false
        });
        makeStrutBetween(`biwa_peg_string_${i + 1}`, pNut, pegAnchorInBiwa[i], L.rString * 0.9, matString, {
            parent: biwaGroup,
            embed: 0.003 * S,
            radialSeg: 6,
            shadow: false
        });
    }
    pinGeo.dispose();

    // Hero Asymmetry 1: Left-side decorative silk knot & hanging tassel (fusa)
    const tasselX = L.neckWTop * 0.62;
    const tasselY = neckTopY - 0.042 * S;
    const tasselZ = L.frontZ - 0.012 * S;
    makeStrutBetween('biwa_tassel_cord', [0, neckTopY - 0.025 * S, tasselZ], [tasselX, tasselY - 0.03 * S, tasselZ], 0.004 * S, matSilk, {
        parent: biwaGroup,
        embed: 0.006 * S,
        radialSeg: 6
    });
    const knot = makeMesh(
        'biwa_tassel_knot',
        makeLatheProfile([[0, 0], [0.014 * S, 0.006 * S], [0.016 * S, 0.016 * S], [0.011 * S, 0.024 * S], [0, 0.026 * S]], 10),
        matSilk
    );
    knot.position.set(tasselX, tasselY - 0.052 * S, tasselZ);
    const tassel = markNamedPart(makeMesh(
        'biwa_silk_tassel',
        makeLatheProfile([[0, 0], [0.020 * S, 0.004 * S], [0.016 * S, 0.042 * S], [0.009 * S, 0.072 * S], [0, 0.078 * S]], 10),
        matSilk
    ));
    tassel.position.set(tasselX, tasselY - 0.126 * S, tasselZ);
    tassel.rotation.z = 0.08;
    biwaGroup.add(knot, tassel);

    // ---- 4. Optional Fan-Shaped Wooden Plectrum (bachi) in Right-Side Cradle ----
    if (hasBachi) {
        const bx = -(L.uprightX + 0.044 * S);
        const by = L.cradleY + 0.14 * S;
        const bz = L.uprightZ + 0.015 * S;

        const bachiBracket = makeMesh('stand_bachi_bracket', makeRoundedBox(0.068 * S, 0.024 * S, 0.046 * S, 0.005 * S, 1, 2.5), matStand);
        bachiBracket.position.set(bx + 0.016 * S, by, bz);
        const bachiBrassClip = makeMesh('stand_bachi_clip', makeRoundedBox(0.022 * S, 0.032 * S, 0.052 * S, 0.004 * S, 1, 2.5), matBrass);
        bachiBrassClip.position.set(bx - 0.006 * S, by + 0.004 * S, bz);
        standGroup.add(bachiBracket, bachiBrassClip);

        const bachiPts = [
            [-0.014 * S, 0],
            [0.014 * S, 0],
            [0.022 * S, 0.095 * S],
            [0.082 * S, 0.185 * S],
            [0.068 * S, 0.205 * S],
            [-0.068 * S, 0.205 * S],
            [-0.082 * S, 0.185 * S],
            [-0.022 * S, 0.095 * S]
        ];
        const bachiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bachiPts, 0.014 * S, 0.003 * S, {
            axis: 'z',
            cornerRadius: 0.005 * S,
            bevelSegments: 2
        }));
        const bachi = markNamedPart(makeMesh('biwa_bachi_plectrum', bachiGeo, matSoundboard));
        bachi.position.set(bx - 0.018 * S, by - 0.035 * S, bz + 0.006 * S);
        bachi.rotation.set(0.08, 0.28, 0.18);
        const bachiTip = makeMesh('biwa_bachi_tip', makeRoundedBox(0.148 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIvory);
        bachiTip.position.set(0, 0.194 * S, 0);
        bachi.add(bachiTip);
        standGroup.add(bachi);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('prop_slot', standGroup, [-(L.uprightX + 0.05 * S), L.cradleY + 0.16 * S, L.uprightZ + 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('display_top', standGroup, [0, L.footH + L.plinthH, L.standD * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(standGroup, { name: 'col_biwa_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    addAutoCollider(biwaGroup, { name: 'col_biwa_lute', type: 'box', parentNode: biwaGroup, layer: 'prop' });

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