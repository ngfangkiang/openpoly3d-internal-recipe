// Asset: three_string_shamisen | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese three-string shamisen with carved itomaki pegs, koma bridge, brocade doukake, bachi plectrum, and lacquered stand.

export const meta = {
    id: 'three_string_shamisen',
    name: 'Three-String Shamisen',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'display_stand'],
    sceneTags: ['shamisen', 'instrument', 'music', 'japanese', 'traditional', 'stage', 'wood', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tsugaru_crimson', options: ['tsugaru_crimson', 'kyoto_ebony', 'sakura_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.00, min: 0.85, max: 1.15, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasBachiPlectrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.00, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tsugaru Stage Hero',
            values: { colorway: 'tsugaru_crimson', accentColor: '', neckLength: 1.00, hasDisplayStand: true, hasBachiPlectrum: true, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Compact Solo Shamisen',
            values: { colorway: 'sakura_ivory', accentColor: '', neckLength: 0.85, hasDisplayStand: false, hasBachiPlectrum: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Kyoto Concert',
            values: { colorway: 'kyoto_ebony', accentColor: '', neckLength: 1.15, hasDisplayStand: true, hasBachiPlectrum: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Stage Recital',
            values: { colorway: 'tsugaru_crimson', accentColor: '#FF9E2C', neckLength: 1.00, hasDisplayStand: true, hasBachiPlectrum: false, nightMode: true, scale: 1.00 }
        },
        alt_silhouette: {
            label: 'Sakura Hosozao & Bachi',
            values: { colorway: 'sakura_ivory', accentColor: '#D4A24C', neckLength: 1.10, hasDisplayStand: false, hasBachiPlectrum: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['taiko_stage_drum', 'koto_floor_zither', 'lacquered_music_stand', 'kabuki_stage_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tsugaru_crimson', 'kyoto_ebony', 'sakura_ivory'], 'tsugaru_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.85, 1.15, 1.00);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasBachiPlectrum = options.hasBachiPlectrum !== undefined ? Boolean(options.hasBachiPlectrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.00);

    setAppliedOptions({ colorway, accentColor, neckLength, hasDisplayStand, hasBachiPlectrum, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tsugaru_crimson: {
            wood: '#6B3420', standWood: '#2A1D19', skin: '#F6EEDB',
            silk: '#B82E3A', ivory: '#F5E9CE', bachiHandle: '#4E2A1E',
            brass: '#D4A24C', string: '#E8D8B0', glow: '#FF9E2C'
        },
        kyoto_ebony: {
            wood: '#2F2623', standWood: '#1F1B1A', skin: '#F4EBD7',
            silk: '#29497A', ivory: '#EFE4CC', bachiHandle: '#261D1A',
            brass: '#DFB45C', string: '#E6D6AE', glow: '#FFB84D'
        },
        sakura_ivory: {
            wood: '#8F5738', standWood: '#523424', skin: '#FAF2E3',
            silk: '#C95B74', ivory: '#FFF5E2', bachiHandle: '#6E3F29',
            brass: '#D9AE59', string: '#EFE2BE', glow: '#FF9E64'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tsugaru_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standBaseHVal = 0.042 * S;
    const douBotYVal = hasDisplayStand ? (standBaseHVal + 0.048 * S) : (0.036 * S);
    const douHVal = 0.235 * S;
    const douDVal = 0.104 * S;
    const saoLenVal = 0.68 * neckLength * S;

    const L = strictLayout({
        S,
        neckLength,
        hasDisplayStand,
        hasBachiPlectrum,
        standW: 0.35 * S,
        standD: 0.28 * S,
        standBaseH: standBaseHVal,
        douW: 0.218 * S,
        douH: douHVal,
        douD: douDVal,
        douBotY: douBotYVal,
        douCenterY: douBotYVal + douHVal * 0.5,
        douTopY: douBotYVal + douHVal,
        skinFrontZ: douDVal * 0.5 + 0.008 * S,
        nakagoH: 0.030 * S,
        saoLen: saoLenVal,
        saoTopY: douBotYVal + douHVal + saoLenVal,
        saoWBot: 0.036 * S,
        saoWTop: 0.028 * S,
        saoD: 0.030 * S,
        komaY: douBotYVal + douHVal * 0.36,
        komaTopZ: douDVal * 0.5 + 0.030 * S,
        nutY: douBotYVal + douHVal + saoLenVal - 0.012 * S,
        nutTopZ: 0.030 * S * 0.5 + 0.009 * S,
        rPegBase: 0.008 * S,
        rPegHead: 0.015 * S,
        pegLen: 0.092 * S,
        rPost: 0.014 * S
    });

    const matWood = makeMat('mat_shamisen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.74, metalness: 0.02
    });
    const matSkin = makeMat('mat_shamisen_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.58, metalness: 0.01, microKind: 'leather'
    });
    const matSilk = makeMat('mat_shamisen_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIvory = makeMat('mat_shamisen_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBachiHandle = makeMat('mat_bachi_handle', 'wood_natural', {
        color: pal.bachiHandle, roughness: 0.62, metalness: 0.03
    });
    const matBrass = makeMat('mat_shamisen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matString = makeMat('mat_shamisen_string', 'metal_hardware', {
        color: pal.string, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.70
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPickguardDecal = makeCanvasDecal('mat_pickguard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.20);
        ctx.quadraticCurveTo(w * 0.68, h * 0.16, w * 0.86, h * 0.52);
        ctx.quadraticCurveTo(w * 0.72, h * 0.88, w * 0.22, h * 0.84);
        ctx.quadraticCurveTo(w * 0.36, h * 0.54, w * 0.14, h * 0.20);
        ctx.closePath();
        ctx.fillStyle = '#E6D4B2';
        ctx.fill();
        ctx.lineWidth = w * 0.024;
        ctx.strokeStyle = '#B8893A';
        ctx.stroke();

        ctx.strokeStyle = '#9E2B35';
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(w * 0.54, h * (0.38 + i * 0.14), w * 0.12, Math.PI * 1.1, Math.PI * 1.9);
            ctx.stroke();
        }
        ctx.restore();
    }, { size: 256, roughness: 0.52, metalness: 0.06, transparent: true });

    const matBackSealDecal = makeCanvasDecal('mat_back_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(138, 108, 72, 0.45)';
        ctx.lineWidth = w * 0.018;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);

        ctx.fillStyle = '#B82E3A';
        ctx.fillRect(w * 0.36, h * 0.36, w * 0.28, h * 0.28);
        ctx.strokeStyle = '#F6EEDB';
        ctx.lineWidth = w * 0.022;
        ctx.strokeRect(w * 0.40, h * 0.40, w * 0.20, h * 0.20);
        ctx.fillStyle = '#F6EEDB';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('三', w * 0.50, h * 0.51, w * 0.18);
    }, { size: 256, roughness: 0.62, metalness: 0.02, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241B17';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.07));
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);

        ctx.fillStyle = '#F2D28B';
        ctx.font = `bold ${Math.round(h * 0.40)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAMISEN', w * 0.50, h * 0.46, w * 0.80);

        ctx.fillStyle = '#D4A24C';
        ctx.font = `${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('THREE-STRING LUTE', w * 0.50, h * 0.78, w * 0.78);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tsugaru_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shamisen_wood) matByName.mat_shamisen_wood.color.set(p.wood);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_shamisen_skin) matByName.mat_shamisen_skin.color.set(p.skin);
        if (matByName.mat_shamisen_silk) matByName.mat_shamisen_silk.color.set(p.silk);
        if (matByName.mat_shamisen_ivory) matByName.mat_shamisen_ivory.color.set(p.ivory);
        if (matByName.mat_bachi_handle) matByName.mat_bachi_handle.color.set(p.bachiHandle);
        if (matByName.mat_shamisen_brass) matByName.mat_shamisen_brass.color.set(p.brass);
        if (matByName.mat_shamisen_string) matByName.mat_shamisen_string.color.set(p.string);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Soundbox (Dou) & Stretched Drumheads (Kawa) ----
    const douFrame = markNamedPart(makeMesh(
        'shamisen_dou_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.douW, L.douH, L.douD, 0.026 * S, 3, 2.35), 0.10),
        matWood
    ));
    douFrame.position.set(0, L.douCenterY, 0);
    animGroup.add(douFrame);

    const skinGeo = makeRoundedBox(L.douW - 0.022 * S, L.douH - 0.022 * S, 0.014 * S, 0.016 * S, 2, 2.40);
    const skinFront = markNamedPart(makeMesh('shamisen_skin_front', skinGeo, matSkin));
    skinFront.position.set(0, L.douCenterY, L.douD * 0.5 + 0.001 * S);
    const skinBack = markNamedPart(makeMesh('shamisen_skin_back', skinGeo, matSkin));
    skinBack.position.set(0, L.douCenterY, -(L.douD * 0.5 + 0.001 * S));
    animGroup.add(skinFront, skinBack);
    skinGeo.dispose();

    const rimBandGeo = makeRoundedBox(L.douW + 0.006 * S, 0.014 * S, L.douD + 0.006 * S, 0.006 * S, 2, 2.45);
    const rimBandTop = makeMesh('shamisen_dou_trim_top', rimBandGeo, matBrass);
    rimBandTop.position.set(0, L.douTopY - 0.024 * S, 0);
    const rimBandBot = makeMesh('shamisen_dou_trim_bot', rimBandGeo, matBrass);
    rimBandBot.position.set(0, L.douBotY + 0.024 * S, 0);
    animGroup.add(rimBandTop, rimBandBot);
    rimBandGeo.dispose();

    mountSurfaceDecal('shamisen_pickguard_decal', skinFront, matPickguardDecal, [L.douW * 0.56, L.douH * 0.48], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.022 * S, 0.028 * S], parent: animGroup
    });
    mountSurfaceDecal('shamisen_back_seal_decal', skinBack, matBackSealDecal, [L.douW * 0.52, L.douH * 0.52], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // ---- 2. Brocade Body Cover (Doukake) & Braided Silk Cords ----
    const doukakeWrap = markNamedPart(makeMesh(
        'shamisen_doukake_wrap',
        makeRoundedBox(0.024 * S, L.douH * 0.72, L.douD + 0.024 * S, 0.010 * S, 2, 2.30),
        matSilk
    ));
    doukakeWrap.position.set(-L.douW * 0.5 - 0.004 * S, L.douCenterY + 0.004 * S, 0);
    animGroup.add(doukakeWrap);

    const cordPtsTop = [
        [-L.douW * 0.5 - 0.006 * S, L.douCenterY + L.douH * 0.30, L.douD * 0.5 + 0.008 * S],
        [-L.douW * 0.30, L.douTopY + 0.005 * S, L.douD * 0.28],
        [-L.douW * 0.14, L.douTopY + 0.006 * S, 0],
        [-L.douW * 0.30, L.douTopY + 0.005 * S, -L.douD * 0.28],
        [-L.douW * 0.5 - 0.006 * S, L.douCenterY + L.douH * 0.30, -(L.douD * 0.5 + 0.008 * S)]
    ];
    const cordPtsBot = [
        [-L.douW * 0.5 - 0.006 * S, L.douCenterY - L.douH * 0.30, L.douD * 0.5 + 0.008 * S],
        [-L.douW * 0.30, L.douBotY - 0.005 * S, L.douD * 0.28],
        [-L.douW * 0.14, L.douBotY - 0.006 * S, 0],
        [-L.douW * 0.30, L.douBotY - 0.005 * S, -L.douD * 0.28],
        [-L.douW * 0.5 - 0.006 * S, L.douCenterY - L.douH * 0.30, -(L.douD * 0.5 + 0.008 * S)]
    ];
    const cordTop = makeMesh('shamisen_doukake_cord_top', makeTaperedTube(cordPtsTop, 0.0045 * S, 12, 6, { profile: 'round' }), matSilk);
    const cordBot = makeMesh('shamisen_doukake_cord_bot', makeTaperedTube(cordPtsBot, 0.0045 * S, 12, 6, { profile: 'round' }), matSilk);
    animGroup.add(cordTop, cordBot);

    // ---- 3. Tailpiece Pin (Nakago) & Silk Tail Cord (Neo) ----
    const nakagoPin = markNamedPart(makeMesh(
        'shamisen_nakago_pin',
        makeRoundedBox(0.028 * S, L.nakagoH + 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.40),
        matWood
    ));
    nakagoPin.position.set(0, L.douBotY - L.nakagoH * 0.5 + 0.008 * S, 0);
    const nakagoCap = makeMesh('shamisen_nakago_cap', makeRoundedBox(0.032 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.50), matBrass);
    nakagoCap.position.set(0, L.douBotY - L.nakagoH + 0.005 * S, 0);
    animGroup.add(nakagoPin, nakagoCap);

    const neoPts = [
        [-0.014 * S, L.douBotY - 0.010 * S, -0.010 * S],
        [-0.018 * S, L.douBotY - 0.008 * S, L.douD * 0.36],
        [-0.012 * S, L.douBotY + 0.026 * S, L.skinFrontZ + 0.005 * S],
        [0, L.douBotY + 0.030 * S, L.skinFrontZ + 0.006 * S],
        [0.012 * S, L.douBotY + 0.026 * S, L.skinFrontZ + 0.005 * S],
        [0.018 * S, L.douBotY - 0.008 * S, L.douD * 0.36],
        [0.014 * S, L.douBotY - 0.010 * S, -0.010 * S]
    ];
    const neoCord = markNamedPart(makeMesh(
        'shamisen_neo_cord',
        makeTaperedTube(neoPts, 0.0065 * S, 16, 6, { profile: 'round' }),
        matSilk
    ));
    animGroup.add(neoCord);

    // ---- 4. Hatomune Heel & 3-Piece Jointed Neck (Sao) ----
    const heelGeo = makeRoundedBox(L.saoWBot * 1.48, 0.066 * S, L.saoD * 1.62, 0.014 * S, 2, 2.25, 0.72);
    const hatomuneHeel = markNamedPart(makeMesh('shamisen_hatomune_heel', heelGeo, matWood));
    hatomuneHeel.position.set(0, L.douTopY + 0.020 * S, 0);
    animGroup.add(hatomuneHeel);

    const segLen = L.saoLen / 3;
    const saoWidths = [L.saoWBot, (L.saoWBot + L.saoWTop) * 0.5, L.saoWTop];
    const saoNames = ['shamisen_sao_lower', 'shamisen_sao_mid', 'shamisen_sao_upper'];
    for (let i = 0; i < 3; i++) {
        const yMid = L.douTopY + segLen * (i + 0.5);
        const wSeg = saoWidths[i];
        const segGeo = makeRoundedBox(wSeg, segLen + 0.012 * S, L.saoD, 0.007 * S, 2, 2.45, 0.94);
        const segMesh = markNamedPart(makeMesh(saoNames[i], segGeo, matWood));
        segMesh.position.set(0, yMid, 0);
        animGroup.add(segMesh);
        if (i < 2) {
            const ringY = L.douTopY + segLen * (i + 1);
            const ringMesh = makeMesh(
                `shamisen_sao_joint_ring_${i + 1}`,
                makeRoundedBox(wSeg + 0.005 * S, 0.012 * S, L.saoD + 0.005 * S, 0.003 * S, 1, 2.55),
                matBrass
            );
            ringMesh.position.set(0, ringY, 0);
            animGroup.add(ringMesh);
        }
    }

    // Upper Nut (Kamigoma) & Azuma-Sawari Buzz Screw
    const kamigoma = markNamedPart(makeMesh(
        'shamisen_kamigoma_nut',
        bakeConvexEdgeHighlight(makeRoundedBox(L.saoWTop + 0.004 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.50)),
        matBrass
    ));
    kamigoma.position.set(0, L.nutY, L.saoD * 0.5 + 0.003 * S);
    const sawariScrew = makeMesh(
        'shamisen_sawari_screw',
        makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S], [0.004 * S, 0.016 * S], [0, 0.016 * S]], 8),
        matBrass
    );
    sawariScrew.rotation.z = -Math.PI * 0.5;
    sawariScrew.position.set(L.saoWTop * 0.5 - 0.002 * S, L.nutY - 0.022 * S, 0);
    animGroup.add(kamigoma, sawariScrew);

    // ---- 5. Curved Headstock (Tenjin) & 3 Carved Tuning Pegs (Itomaki) ----
    const tenjinPts = [
        [0.015 * S, -0.014 * S],
        [0.015 * S, 0.030 * S],
        [-0.004 * S, 0.072 * S],
        [-0.044 * S, 0.118 * S],
        [-0.088 * S, 0.136 * S],
        [-0.096 * S, 0.122 * S],
        [-0.056 * S, 0.090 * S],
        [-0.024 * S, 0.044 * S],
        [-0.016 * S, -0.014 * S]
    ];
    const tenjinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tenjinPts, L.saoWTop * 1.24, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    const tenjinMesh = markNamedPart(makeMesh('shamisen_tenjin_headstock', tenjinGeo, matWood));
    tenjinMesh.position.set(0, L.saoTopY, 0);
    animGroup.add(tenjinMesh);

    const tenjinSlot = makeMesh(
        'shamisen_tenjin_slot',
        makeRecessedPanel(L.saoWTop * 0.72, 0.078 * S, 0.016 * S, 0.005 * S, 0.010 * S, 0.002 * S),
        matStandWood
    );
    tenjinSlot.position.set(0, L.saoTopY + 0.046 * S, -0.002 * S);
    tenjinSlot.rotation.x = -0.44;
    const tenjinCap = makeMesh(
        'shamisen_tenjin_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.saoWTop * 1.32, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.40)),
        matBrass
    );
    tenjinCap.position.set(0, L.saoTopY + 0.126 * S, -0.086 * S);
    tenjinCap.rotation.x = -0.82;
    const tenjinGem = makeMesh(
        'shamisen_tenjin_gem',
        makeRoundedBox(L.saoWTop * 0.56, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.40),
        matGlow,
        false
    );
    tenjinGem.position.set(0, L.saoTopY + 0.122 * S, -0.074 * S);
    tenjinGem.rotation.x = -0.82;
    animGroup.add(tenjinSlot, tenjinCap, tenjinGem);

    const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPegBase, 0],
        [L.rPegBase * 1.15, L.pegLen * 0.42],
        [L.rPegHead, L.pegLen * 0.88],
        [L.rPegHead * 0.82, L.pegLen],
        [0, L.pegLen]
    ], 8), 0.10);
    const pegTipGeo = makeLatheProfile([
        [0, 0],
        [L.rPegHead * 1.06, 0],
        [L.rPegHead * 1.02, 0.012 * S],
        [L.rPegHead * 0.72, 0.016 * S],
        [0, 0.016 * S]
    ], 8);

    const pegConfigs = [
        { name: 'shamisen_itomaki_1', side: 1, yOff: 0.032 * S, zOff: -0.006 * S },
        { name: 'shamisen_itomaki_2', side: -1, yOff: 0.058 * S, zOff: -0.022 * S },
        { name: 'shamisen_itomaki_3', side: 1, yOff: 0.084 * S, zOff: -0.040 * S }
    ];
    for (let i = 0; i < pegConfigs.length; i++) {
        const cfg = pegConfigs[i];
        const peg = markNamedPart(makeMesh(cfg.name, pegGeo, matIvory));
        peg.rotation.z = cfg.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        peg.position.set(cfg.side * (L.saoWTop * 0.42), L.saoTopY + cfg.yOff, cfg.zOff);
        const tip = makeMesh(`shamisen_itomaki_tip_${i + 1}`, pegTipGeo, matBrass);
        tip.rotation.z = peg.rotation.z;
        tip.position.set(cfg.side * (L.saoWTop * 0.42 + L.pegLen * 0.86), L.saoTopY + cfg.yOff, cfg.zOff);
        animGroup.add(peg, tip);
    }
    pegGeo.dispose();
    pegTipGeo.dispose();

    // ---- 6. Koma Bridge & 3 Graduated Strings (Ito) ----
    const komaPts = [
        [-0.038 * S, 0],
        [0.038 * S, 0],
        [0.028 * S, 0.024 * S],
        [-0.028 * S, 0.024 * S]
    ];
    const komaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(komaPts, 0.012 * S, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 2
    }), 0.12);
    const komaMesh = markNamedPart(makeMesh('shamisen_koma_bridge', komaGeo, matIvory));
    komaMesh.rotation.x = Math.PI * 0.5;
    komaMesh.position.set(0, L.komaY, L.skinFrontZ + 0.011 * S);
    animGroup.add(komaMesh);

    const stringSpecs = [
        { tag: '1', xNut: 0.0085 * S, xKoma: 0.014 * S, rString: 0.0026 * S },
        { tag: '2', xNut: 0, xKoma: 0, rString: 0.0021 * S },
        { tag: '3', xNut: -0.0085 * S, xKoma: -0.014 * S, rString: 0.0017 * S }
    ];
    for (const st of stringSpecs) {
        const pNeo = [st.xKoma * 0.62, L.douBotY + 0.026 * S, L.skinFrontZ + 0.005 * S];
        const pKoma = [st.xKoma, L.komaY, L.komaTopZ];
        const pNut = [st.xNut, L.nutY, L.nutTopZ];
        const pPeg = [st.xNut * 0.70, L.saoTopY + 0.056 * S, -0.016 * S];
        makeStrutBetween(`shamisen_string_tail_${st.tag}`, pNeo, pKoma, st.rString, matString, {
            parent: animGroup, embed: 0.003 * S, radialSeg: 6
        });
        makeStrutBetween(`shamisen_string_${st.tag}`, pKoma, pNut, st.rString, matString, {
            parent: animGroup, embed: 0.003 * S, radialSeg: 6
        });
        makeStrutBetween(`shamisen_string_head_${st.tag}`, pNut, pPeg, st.rString * 0.92, matString, {
            parent: animGroup, embed: 0.004 * S, radialSeg: 6
        });
    }

    // ---- 7. Optional Lacquered Display Stand (Shamisen-tate) ----
    if (L.hasDisplayStand) {
        const standBase = markNamedPart(makeMesh(
            'shamisen_stand_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.012 * S, 2, 2.45), 0.10),
            matStandWood
        ));
        standBase.position.set(0, L.standBaseH * 0.5, 0);
        animGroup.add(standBase);

        const glowStrip = makeMesh(
            'shamisen_stand_glow_strip',
            makeRoundedBox(L.standW * 0.72, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.50),
            matGlow,
            false
        );
        glowStrip.position.set(0, L.standBaseH + 0.003 * S, L.standD * 0.5 - 0.028 * S);
        animGroup.add(glowStrip);

        const plaqueHousing = markNamedPart(makeMesh(
            'shamisen_stand_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.55)),
            matBrass
        ));
        mountOnBounds(plaqueHousing, standBase, '+z', 0.004 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('shamisen_plaque_decal', plaqueHousing, matPlaqueDecal, [0.136 * S, 0.028 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const footGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.048 * S, 0.006 * S, 1, 2.40);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`shamisen_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.standW * 0.5 - 0.032 * S), 0.009 * S, sz * (L.standD * 0.5 - 0.032 * S));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin side cradle uprights supporting the bottom of the Dou
        const cradleX = L.douW * 0.34;
        const rearZ = -(L.douD * 0.5 + 0.038 * S);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `shamisen_stand_cradle_post_${tag}`,
                [sx * cradleX, L.standBaseH - 0.012 * S, rearZ],
                [sx * cradleX, L.douBotY - 0.006 * S, rearZ],
                L.rPost * 0.88,
                matStandWood,
                { parent: animGroup, embed: 0.012 * S }
            );
            makeStrutBetween(
                `shamisen_stand_cradle_arm_${tag}`,
                [sx * cradleX, L.douBotY - 0.008 * S, rearZ],
                [sx * cradleX, L.douBotY - 0.008 * S, L.douD * 0.34],
                L.rPost * 0.82,
                matSilk,
                { parent: animGroup, embed: 0.010 * S }
            );
        }

        // Tall rear neck support column + upper felt yoke
        const yokeY = L.douTopY + L.saoLen * 0.46;
        makeStrutBetween(
            'shamisen_stand_rear_column',
            [0, L.standBaseH - 0.012 * S, rearZ],
            [0, yokeY, rearZ],
            L.rPost,
            matStandWood,
            { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            'shamisen_stand_rear_crossbar',
            [-cradleX, L.douBotY - 0.008 * S, rearZ],
            [cradleX, L.douBotY - 0.008 * S, rearZ],
            L.rPost * 0.78,
            matBrass,
            { parent: animGroup, embed: 0.010 * S }
        );
        makeStrutBetween(
            'shamisen_stand_yoke_stem',
            [0, yokeY, rearZ],
            [0, yokeY, -(L.saoD * 0.5 + 0.006 * S)],
            L.rPost * 0.75,
            matBrass,
            { parent: animGroup, embed: 0.010 * S }
        );
        const yokePts = [
            [-L.saoWBot * 0.68, yokeY, 0.008 * S],
            [-L.saoWBot * 0.62, yokeY, -(L.saoD * 0.5 + 0.008 * S)],
            [0, yokeY, -(L.saoD * 0.5 + 0.012 * S)],
            [L.saoWBot * 0.62, yokeY, -(L.saoD * 0.5 + 0.008 * S)],
            [L.saoWBot * 0.68, yokeY, 0.008 * S]
        ];
        const neckYoke = markNamedPart(makeMesh(
            'shamisen_stand_neck_yoke',
            makeTaperedTube(yokePts, 0.0085 * S, 12, 6, { profile: 'round' }),
            matSilk
        ));
        animGroup.add(neckYoke);

        addSocket('tabletop_center', animGroup, [0, L.standBaseH, L.standD * 0.28], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // ---- 8. Optional Ginkgo-Leaf Plectrum (Bachi) ----
    if (L.hasBachiPlectrum) {
        const bachiGroup = new THREE.Group();
        bachiGroup.name = 'shamisen_bachi_group';

        const bladePts = [
            [-0.014 * S, 0],
            [0.014 * S, 0],
            [0.052 * S, 0.138 * S],
            [0, 0.146 * S],
            [-0.052 * S, 0.138 * S]
        ];
        const bachiBlade = markNamedPart(makeMesh(
            'shamisen_bachi_blade',
            bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, {
                axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
            }), 0.12),
            matIvory
        ));
        bachiBlade.position.set(0, 0.052 * S, 0);

        const bachiHandle = markNamedPart(makeMesh(
            'shamisen_bachi_handle',
            makeRoundedBox(0.028 * S, 0.068 * S, 0.020 * S, 0.006 * S, 2, 2.40),
            matBachiHandle
        ));
        bachiHandle.position.set(0, 0.034 * S, 0);

        const bachiBand = makeMesh(
            'shamisen_bachi_band',
            makeRoundedBox(0.032 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.50),
            matBrass
        );
        bachiBand.position.set(0, 0.062 * S, 0);
        bachiGroup.add(bachiBlade, bachiHandle, bachiBand);

        if (L.hasDisplayStand) {
            const restX = L.standW * 0.34;
            const restZ = L.standD * 0.24;
            const bachiRest = makeMesh(
                'shamisen_bachi_rest',
                makeRoundedBox(0.058 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.40),
                matBrass
            );
            bachiRest.position.set(restX, L.standBaseH + 0.008 * S, restZ);
            animGroup.add(bachiRest);
            bachiGroup.position.set(restX, L.standBaseH + 0.012 * S, restZ);
            bachiGroup.rotation.set(-0.20, -0.35, -0.10);
        } else {
            bachiGroup.position.set(L.douW * 0.5 + 0.044 * S, 0.004 * S, 0.042 * S);
            bachiGroup.rotation.set(-0.18, -0.45, 0.14);
        }
        animGroup.add(bachiGroup);
    }

    // ---- 9. Sockets, Colliders & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.saoTopY + 0.16 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_shamisen_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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