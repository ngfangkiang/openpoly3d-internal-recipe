// Asset: blow_tube_melodica | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted 32/37-key melodica with skinned corrugated blow tube, mouthpiece, acoustic grille & optional walnut cradle.
export const meta = {
    id: 'blow_tube_melodica',
    name: 'Blow Tube Melodica',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'keyboard_wind', 'desk_showcase'],
    sceneTags: ['melodica', 'instrument', 'music', 'keyboard', 'wind', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_blue', options: ['sky_blue', 'crimson_stage', 'studio_black', 'mint_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyLayout: { type: 'select', group: 'proportion', default: '32_key', options: ['32_key', '37_key'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasRearHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Sky Blue 32-Key', values: { colorway: 'sky_blue', accentColor: '', keyLayout: '32_key', hasDisplayStand: true, hasRearHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tabletop Compact 32-Key', values: { colorway: 'mint_pastel', accentColor: '', keyLayout: '32_key', hasDisplayStand: false, hasRearHandle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Concert Pro 37-Key', values: { colorway: 'studio_black', accentColor: '', keyLayout: '37_key', hasDisplayStand: true, hasRearHandle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Night Session', values: { colorway: 'crimson_stage', accentColor: '#00E5FF', keyLayout: '32_key', hasDisplayStand: true, hasRearHandle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Portable 37-Key Flat', values: { colorway: 'crimson_stage', accentColor: '#FF9E2C', keyLayout: '37_key', hasDisplayStand: false, hasRearHandle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desktop_music_stand', 'retro_synthesizer_keyboard', 'vintage_studio_microphone', 'compact_guitar_amplifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, registerJoint,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_blue', 'crimson_stage', 'studio_black', 'mint_pastel'], 'sky_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyLayout = pick(options.keyLayout, ['32_key', '37_key'], '32_key');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasRearHandle = options.hasRearHandle !== undefined ? Boolean(options.hasRearHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, keyLayout, hasDisplayStand, hasRearHandle, nightMode, scale: S });

    const PALETTES = {
        sky_blue: { body: '#2F88D8', trim: '#E8F2FC', tube: '#F4F7FA', wood: '#8B5A32', glow: '#00E5FF' },
        crimson_stage: { body: '#C93B4B', trim: '#FFF2E6', tube: '#F7F3EE', wood: '#6E4726', glow: '#FF9E2C' },
        studio_black: { body: '#2B313B', trim: '#D4A24C', tube: '#3A414A', wood: '#7A4F2B', glow: '#00E5FF' },
        mint_pastel: { body: '#49B596', trim: '#FFF8EC', tube: '#F6FAF8', wood: '#B88958', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const is37 = keyLayout === '37_key';
    const whiteCount = is37 ? 22 : 19;
    const keyPitch = 0.0255 * S;
    const keybedW = whiteCount * keyPitch;
    const bodyW = keybedW + 0.095 * S;
    const bodyD = 0.165 * S;
    const bodyH = 0.068 * S;
    const footH = 0.014 * S;
    const standLiftY = hasDisplayStand ? 0.052 * S : footH;
    const bodyBotY = standLiftY - 0.004 * S;
    const bodyMidY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;

    const L = strictLayout({
        S,
        whiteCount,
        keyPitch,
        keybedW,
        bodyW,
        bodyD,
        bodyH,
        footH,
        standLiftY,
        bodyBotY,
        bodyMidY,
        bodyTopY,
        deckH: 0.020 * S,
        deckD: 0.088 * S,
        deckZ: -bodyD * 0.5 + 0.048 * S,
        keyZ: bodyD * 0.5 - 0.042 * S,
        keyLen: 0.082 * S,
        keyH: 0.018 * S,
        intakeY: bodyMidY + 0.003 * S,
        intakeZ: -0.018 * S,
        rCollar: 0.017 * S,
        rTube: 0.0115 * S,
        rFoot: 0.013 * S,
        rButton: 0.011 * S,
        rScrew: 0.0048 * S
    });

    const matBody = makeMat('mat_melodica_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.05, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_melodica_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matWhiteKey = makeMat('mat_melodica_white_key', 'secondary_trim', {
        color: '#FFF9F0', roughness: 0.22, metalness: 0.02, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
    });
    const matBlackKey = makeMat('mat_melodica_black_key', 'secondary_trim', {
        color: '#23272F', roughness: 0.18, metalness: 0.04, hdrClearcoat: 0.76, hdrClearcoatRoughness: 0.12
    });
    const matTube = makeMat('mat_melodica_tube', 'secondary_trim', {
        color: pal.tube, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_melodica_rubber', 'secondary_trim', {
        color: '#2A2F38', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_melodica_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_melodica_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_melodica_stand', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matLed = makeMat('mat_melodica_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_melodica_body) matByName.mat_melodica_body.color.set(p.body);
        if (matByName.mat_melodica_trim) matByName.mat_melodica_trim.color.set(p.trim);
        if (matByName.mat_melodica_tube) matByName.mat_melodica_tube.color.set(p.tube);
        if (matByName.mat_melodica_stand) matByName.mat_melodica_stand.color.set(p.wood);
        if (matByName.mat_melodica_led) {
            matByName.mat_melodica_led.color.set(g);
            setDayEmissive(matByName.mat_melodica_led, g, 0.22);
            setNightEmissive(matByName.mat_melodica_led, g, 1.45);
        }
    });

    // 1. Primary Resonator Body, Upper Soundboard Deck & End Caps
    const lowerHull = markNamedPart(makeMesh(
        'melodica_body_shell',
        makeRoundedBox(L.bodyW, L.bodyH * 0.72, L.bodyD, 0.016 * S, 2, roleProfile.smoothness),
        matBody
    ));
    lowerHull.position.set(0, L.bodyBotY + L.bodyH * 0.36, 0);
    animGroup.add(lowerHull);

    const soundboardDeck = markNamedPart(makeMesh(
        'melodica_soundboard_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.bodyH * 0.56, L.deckD, 0.014 * S, 2, 2.4)),
        matBody
    ));
    soundboardDeck.position.set(0, L.bodyTopY - L.bodyH * 0.26, L.deckZ);
    animGroup.add(soundboardDeck);

    const trimLip = makeMesh(
        'melodica_front_trim_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.010 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matTrim
    );
    trimLip.position.set(0, L.bodyTopY - 0.016 * S, L.deckZ + L.deckD * 0.5 + 0.002 * S);
    animGroup.add(trimLip);

    const keybedFloor = makeMesh(
        'melodica_keybed_tray',
        makeRoundedBox(L.keybedW + 0.018 * S, 0.014 * S, L.keyLen + 0.012 * S, 0.005 * S, 1, 2.5),
        matRubber
    );
    keybedFloor.position.set(0, L.bodyBotY + L.bodyH * 0.66, L.keyZ);
    animGroup.add(keybedFloor);

    const endCapGeo = makeRoundedBox(0.026 * S, L.bodyH * 0.92, L.bodyD - 0.010 * S, 0.012 * S, 2, 2.4);
    const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const cap = markNamedPart(makeMesh(`melodica_end_cap_${tag}`, endCapGeo, matTrim));
        cap.position.set(sgn * (L.bodyW * 0.5 - 0.006 * S), L.bodyMidY - 0.002 * S, 0);
        animGroup.add(cap);

        for (const sz of [-1, 1]) {
            const screw = makeMesh(`melodica_cap_screw_${tag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matChrome);
            screw.position.set(sgn * (L.bodyW * 0.5 + 0.006 * S), L.bodyMidY - 0.004 * S, sz * (L.bodyD * 0.34));
            animGroup.add(screw);
        }
    }
    endCapGeo.dispose();

    // 2. Acoustic Top Sound Grille, Rear Vent, Brand Plaque & Pitch LED Bar
    const grilleW = L.bodyW * 0.40;
    const grilleD = 0.044 * S;
    const grilleX = L.bodyW * 0.21;
    const topGrille = markNamedPart(makeMesh(
        'melodica_acoustic_grille',
        makeRecessedPanel(grilleW, 0.014 * S, grilleD, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' }),
        matRubber
    ));
    topGrille.position.set(grilleX, L.bodyTopY - 0.001 * S, L.deckZ - 0.004 * S);
    animGroup.add(topGrille);

    const louverGeo = makeRoundedBox(grilleW - 0.016 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const t = (i / 3) - 0.5;
        const louver = makeMesh(`melodica_grille_louver_${i}`, louverGeo, matChrome);
        louver.position.set(grilleX, L.bodyTopY + 0.003 * S, L.deckZ - 0.004 * S + t * (grilleD * 0.62));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearVent = markNamedPart(makeMesh(
        'melodica_rear_vent',
        makeRecessedPanel(L.bodyW * 0.34, L.bodyH * 0.42, 0.014 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }),
        matRubber
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(-L.bodyW * 0.16, L.bodyMidY, -L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(rearVent);

    const ledBar = makeMesh(
        'melodica_breath_led_bar',
        makeRoundedBox(0.068 * S, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matLed,
        false
    );
    ledBar.position.set(-L.bodyW * 0.34, L.bodyTopY + 0.003 * S, L.deckZ - 0.016 * S);
    animGroup.add(ledBar);

    const matBrandDecal = makeCanvasDecal('mat_melodica_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        for (let r = 0; r < 3; r++) {
            const ly = 36 + r * 14;
            ctx2d.beginPath();
            ctx2d.moveTo(28, ly);
            ctx2d.lineTo(106, ly);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIR REED', 124, h * 0.44, w - 152);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(is37 ? 'CONCERT 37-KEY' : 'STUDIO 32-KEY', 124, h * 0.74, w - 152);
    }, {
        width: 512, height: 160, roughness: 0.28, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('melodica_brand_plaque', soundboardDeck, matBrandDecal, [L.bodyW * 0.34, 0.044 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [-L.bodyW * 0.16, 0.004 * S], parent: animGroup
    });

    // 3. Sculpted 32/37-Key Piano Keyboard (White + Authentic Octave-Grouped Black Keys)
    const keyStartX = -L.keybedW * 0.5 + L.keyPitch * 0.5;
    const whiteKeyY = L.bodyBotY + L.bodyH * 0.79;
    const whiteKeyGeo = makeRoundedBox(L.keyPitch * 0.87, L.keyH, L.keyLen, 0.0045 * S, 1, 2.35);
    const blackKeyGeo = makeRoundedBox(L.keyPitch * 0.58, L.keyH * 0.82, L.keyLen * 0.58, 0.0038 * S, 1, 2.45, 0.88);
    // Starting on F (index 0 = F, 1 = G, 2 = A, 3 = B, 4 = C, 5 = D, 6 = E): black keys follow F, G, A, C, D
    const hasSharpAfter = [true, true, true, false, true, true, false];

    for (let i = 0; i < L.whiteCount; i++) {
        const kx = keyStartX + i * L.keyPitch;
        const wk = makeMesh(`melodica_white_key_${i}`, whiteKeyGeo, matWhiteKey);
        wk.position.set(kx, whiteKeyY, L.keyZ);
        animGroup.add(wk);

        if (i < L.whiteCount - 1 && hasSharpAfter[i % 7]) {
            const bk = makeMesh(`melodica_black_key_${i}`, blackKeyGeo, matBlackKey);
            bk.position.set(kx + L.keyPitch * 0.5, whiteKeyY + L.keyH * 0.62, L.keyZ - L.keyLen * 0.21);
            animGroup.add(bk);
        }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // 4. Water Drain Valve Button (Rear-Right) & Underside Hand Strap + Rubber Feet
    const drainBezelGeo = makeLatheProfile([
        [0, 0], [L.rButton * 1.38, 0], [L.rButton * 1.38, 0.009 * S],
        [L.rButton * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const drainBezel = markNamedPart(makeMesh('melodica_drain_bezel', drainBezelGeo, matBrass));
    drainBezel.rotation.x = -Math.PI * 0.5;
    drainBezel.position.set(L.bodyW * 0.34, L.bodyMidY, -L.bodyD * 0.5 + 0.004 * S);
    const drainBtnGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0], [L.rButton, 0.014 * S], [L.rButton * 0.82, 0.017 * S], [0, 0.017 * S]
    ], 12);
    const drainBtn = markNamedPart(makeMesh('melodica_drain_button', drainBtnGeo, matChrome));
    drainBtn.rotation.x = -Math.PI * 0.5;
    drainBtn.position.set(L.bodyW * 0.34, L.bodyMidY, -L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(drainBezel, drainBtn);
    drainBezelGeo.dispose();
    drainBtnGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.08, L.footH * 0.45],
        [L.rFoot * 0.92, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`melodica_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            ft.position.set(sx * (L.bodyW * 0.40), L.bodyBotY - L.footH + 0.004 * S, sz * (L.bodyD * 0.34));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    // 5. Left-End Air Intake Collar & Skinned Corrugated Blow Tube + Sculpted Mouthpiece
    const intakeX = -L.bodyW * 0.5;
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.28, 0], [L.rCollar * 1.28, 0.012 * S],
        [L.rCollar * 1.04, 0.018 * S], [L.rCollar * 1.04, 0.036 * S],
        [L.rCollar * 0.88, 0.040 * S], [0, 0.040 * S]
    ], 14);
    const intakeCollar = markNamedPart(makeMesh('melodica_intake_collar', collarGeo, matChrome));
    intakeCollar.rotation.z = Math.PI * 0.5;
    intakeCollar.position.set(intakeX + 0.010 * S, L.intakeY, L.intakeZ);
    animGroup.add(intakeCollar);
    collarGeo.dispose();

    const collarRing = makeMesh(
        'melodica_intake_brass_ring',
        new THREE.TorusGeometry(L.rCollar * 1.06, 0.0038 * S, 8, 16),
        matBrass
    );
    collarRing.rotation.y = Math.PI * 0.5;
    collarRing.position.set(intakeX - 0.016 * S, L.intakeY, L.intakeZ);
    animGroup.add(collarRing);

    const tubeFloorY = Math.max(0.022 * S, L.bodyBotY + 0.008 * S);
    const tubePts = [
        [intakeX - 0.018 * S, L.intakeY, L.intakeZ],
        [intakeX - 0.072 * S, L.intakeY - 0.002 * S, L.intakeZ + 0.006 * S],
        [intakeX - 0.125 * S, tubeFloorY + 0.018 * S, L.intakeZ + 0.048 * S],
        [intakeX - 0.145 * S, tubeFloorY + 0.006 * S, L.intakeZ + 0.115 * S],
        [intakeX - 0.118 * S, tubeFloorY + 0.004 * S, L.intakeZ + 0.188 * S],
        [intakeX - 0.056 * S, tubeFloorY + 0.008 * S, L.intakeZ + 0.238 * S],
        [intakeX + 0.024 * S, tubeFloorY + 0.014 * S, L.intakeZ + 0.256 * S],
        [intakeX + 0.098 * S, tubeFloorY + 0.024 * S, L.intakeZ + 0.246 * S],
        [intakeX + 0.152 * S, tubeFloorY + 0.036 * S, L.intakeZ + 0.220 * S]
    ];
    const tubeRadii = [
        L.rTube * 1.05, L.rTube * 1.14, L.rTube * 0.94, L.rTube * 1.15,
        L.rTube * 0.94, L.rTube * 1.15, L.rTube * 0.94, L.rTube * 1.12, L.rTube * 0.98
    ];
    const tubeRig = makeSkinnedTube('melodica_blow_tube', tubePts, tubeRadii, matTube, {
        boneCount: 4, bonePrefix: 'tube', parent: animGroup,
        tubularSeg: 44, radialSeg: 10, profile: 'round'
    });
    for (let i = 0; i < tubeRig.bones.length; i++) {
        registerJoint(tubeRig.bones[i], {
            role: 'hose_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
        });
    }

    const mouthGroup = markNamedPart(makeGroup('melodica_mouthpiece_group'));
    mouthGroup.position.set(tubeRig.tipLocalPos[0], tubeRig.tipLocalPos[1], tubeRig.tipLocalPos[2]);
    const tipDir = new THREE.Vector3(tubeRig.tipTangent[0], tubeRig.tipTangent[1], tubeRig.tipTangent[2]).normalize();
    mouthGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir);
    tubeRig.tipBone.add(mouthGroup);

    const mpFerruleGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rTube * 1.16, -0.008 * S], [L.rTube * 1.18, 0.012 * S],
        [L.rTube * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const mpFerrule = makeMesh('melodica_mouthpiece_ferrule', mpFerruleGeo, matChrome);
    const mpStem = makeMesh(
        'melodica_mouthpiece_tip',
        makeRoundedBox(0.028 * S, 0.044 * S, 0.016 * S, 0.0055 * S, 2, 2.4, 0.82),
        matWhiteKey
    );
    mpStem.position.set(0, 0.032 * S, 0);
    const mpSlot = makeMesh(
        'melodica_mouthpiece_airway',
        makeRoundedBox(0.016 * S, 0.008 * S, 0.007 * S, 0.002 * S, 1, 2.4),
        matRubber
    );
    mpSlot.position.set(0, 0.052 * S, 0);
    mouthGroup.add(mpFerrule, mpStem, mpSlot);
    mpFerruleGeo.dispose();

    // 6. Optional Rear Carry Handle & Spare Clip (hasRearHandle)
    if (hasRearHandle) {
        const handleSpan = L.bodyW * 0.24;
        const rearZ = -L.bodyD * 0.5;
        const bracketGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`melodica_handle_bracket_${sgn > 0 ? 'r' : 'l'}`, bracketGeo, matChrome);
            brk.position.set(sgn * handleSpan, L.bodyMidY - 0.002 * S, rearZ - 0.003 * S);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const handlePts = [
            [-handleSpan, L.bodyMidY - 0.002 * S, rearZ - 0.004 * S],
            [-handleSpan * 0.86, L.bodyMidY - 0.002 * S, rearZ - 0.032 * S],
            [0, L.bodyMidY - 0.002 * S, rearZ - 0.040 * S],
            [handleSpan * 0.86, L.bodyMidY - 0.002 * S, rearZ - 0.032 * S],
            [handleSpan, L.bodyMidY - 0.002 * S, rearZ - 0.004 * S]
        ];
        const handleMesh = markNamedPart(makeMesh(
            'melodica_rear_carry_handle',
            makeTaperedTube(handlePts, 0.0085 * S, 20, 8, { profile: 'strap', aspect: 0.58, widthHint: [0, 1, 0] }),
            matRubber
        ));
        animGroup.add(handleMesh);
    }

    // 7. Optional Walnut Tabletop Display Cradle (hasDisplayStand)
    if (hasDisplayStand) {
        const standX = L.bodyW * 0.31;
        const riserH = L.standLiftY + 0.006 * S;
        const riserGeo = makeRoundedBox(0.028 * S, riserH, L.bodyD * 0.92, 0.008 * S, 2, 2.4);
        const padGeo = makeRoundedBox(0.032 * S, 0.008 * S, L.bodyD * 0.84, 0.003 * S, 1, 2.4);
        const frontStopGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const riser = markNamedPart(makeMesh(`melodica_stand_riser_${tag}`, riserGeo, matWood));
            riser.position.set(sgn * standX, riserH * 0.5, 0);
            const pad = makeMesh(`melodica_stand_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sgn * standX, L.standLiftY + 0.001 * S, 0);
            const stop = makeMesh(`melodica_stand_lip_${tag}`, frontStopGeo, matBrass);
            stop.position.set(sgn * standX, L.standLiftY + 0.008 * S, L.bodyD * 0.46);
            animGroup.add(riser, pad, stop);
        }
        riserGeo.dispose();
        padGeo.dispose();
        frontStopGeo.dispose();

        makeStrutBetween(
            'melodica_stand_crossbar_rear',
            [-standX, riserH * 0.42, -L.bodyD * 0.28],
            [standX, riserH * 0.42, -L.bodyD * 0.28],
            0.011 * S, matWood, { parent: animGroup, embed: 0.012 * S }
        );
        makeStrutBetween(
            'melodica_stand_crossbar_front',
            [-standX, riserH * 0.36, L.bodyD * 0.24],
            [standX, riserH * 0.36, L.bodyD * 0.24],
            0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
    }

    screwGeo.dispose();

    // 8. Sockets & Analytical Physics Envelope
    addSocket('mouthpiece_tip', mouthGroup, [0, 0.056 * S, 0], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.bodyTopY, L.deckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_melodica_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}