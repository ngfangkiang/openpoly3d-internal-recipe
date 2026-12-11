// Asset: smart_speaker | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'smart_speaker',
    name: 'Smart Speaker',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_device', 'orbital_icon'],
    sceneTags: ['ecommerce', 'product', 'smart_speaker', 'audio', 'tech', 'showcase', 'apple_minimal_saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chalk_silver', options: ['chalk_silver', 'obsidian_brass', 'sage_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.98, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasWaveRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chalk Silver Studio', values: { colorway: 'chalk_silver', accentColor: '', bodyHeight: 0.78, hasPedestal: true, hasWaveRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Mini', values: { colorway: 'sage_studio', accentColor: '', bodyHeight: 0.62, hasPedestal: false, hasWaveRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Brass Tower', values: { colorway: 'obsidian_brass', accentColor: '', bodyHeight: 0.98, hasPedestal: true, hasWaveRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Voice Active', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', bodyHeight: 0.84, hasPedestal: true, hasWaveRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Halo Unit', values: { colorway: 'chalk_silver', accentColor: '#FF9E2C', bodyHeight: 0.72, hasPedestal: false, hasWaveRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wireless_headphones', 'smart_display_hub', 'charging_dock_stand', 'mini_soundbar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chalk_silver', 'obsidian_brass', 'sage_studio'], 'chalk_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.62, 0.98, 0.78);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasWaveRing = options.hasWaveRing !== undefined ? Boolean(options.hasWaveRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasPedestal, hasWaveRing, nightMode, scale: S });

    const PALETTES = {
        chalk_silver: { fabric: '#D8DDE3', shell: '#E7ECF2', metal: '#B8C4D0', base: '#2B303A', glow: '#00E5FF' },
        obsidian_brass: { fabric: '#2E333B', shell: '#1F232A', metal: '#D4A24C', base: '#1B1E24', glow: '#FF9E2C' },
        sage_studio: { fabric: '#6E8578', shell: '#DDE5DF', metal: '#9AA89F', base: '#29332E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.chalk_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = hasPedestal ? 0.026 * S : 0.0;
    const plinthH = hasPedestal ? 0.13 * S : 0.0;
    const speakerBaseY = hasPedestal ? (footH + plinthH - 0.010 * S) : 0.0;
    const bodyH = bodyHeight * S;
    const rBody = 0.255 * S;
    const L = strictLayout({
        S,
        footH,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.66 * S,
        speakerBaseY,
        bodyH,
        rBody,
        rTop: 0.228 * S,
        rBot: 0.224 * S,
        rRing: 0.168 * S,
        rDish: 0.145 * S,
        rWave: 0.43 * S,
        deckY: speakerBaseY + bodyH - 0.036 * S,
        speakerTopY: speakerBaseY + bodyH,
        midY: speakerBaseY + bodyH * 0.52
    });

    const matFabric = makeMat('mat_speaker_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', normalScale: 0.65
    });
    const matShell = makeMat('mat_speaker_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.30, metalness: 0.18, hdrMetalness: 0.45, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBase = makeMat('mat_speaker_base', 'secondary_trim', {
        color: pal.base, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_speaker_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_speaker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matMuteLed = makeMat('mat_speaker_mute_led', 'emissive_core', {
        color: '#FF5A5F', roughness: 0.16, metalness: 0.05,
        emissive: '#FF5A5F', emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: '#FF5A5F', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF5A5F', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chalk_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_speaker_fabric) matByName.mat_speaker_fabric.color.set(p.fabric);
        if (matByName.mat_speaker_shell) matByName.mat_speaker_shell.color.set(p.shell);
        if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
        if (matByName.mat_speaker_base) matByName.mat_speaker_base.color.set(p.base);
        if (matByName.mat_speaker_glow) {
            matByName.mat_speaker_glow.color.set(g);
            setDayEmissive(matByName.mat_speaker_glow, g, 0.38);
            setNightEmissive(matByName.mat_speaker_glow, g, 1.55);
        }
    });

    const segRad = lodSeg(32, 18);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'speaker_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matBase
        ));
        plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
        animGroup.add(plinth);

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [L.rBot + 0.036 * S, 0],
            [L.rBot + 0.040 * S, 0.012 * S],
            [L.rBot + 0.022 * S, 0.024 * S],
            [0, 0.024 * S]
        ], segRad);
        const cradle = markNamedPart(makeMesh('speaker_plinth_cradle', cradleGeo, matMetal));
        cradle.position.set(0, L.footH + L.plinthH - 0.012 * S, 0);
        animGroup.add(cradle);

        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`speaker_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'speaker_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.082 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_speaker_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AURA 360 AI', 34, h * 0.42, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('SPATIAL ACOUSTIC HUB', 34, h * 0.74, w - 160);
            for (let i = 0; i < 4; i++) {
                const bh = 24 + ((i % 2) * 28);
                ctx2d.fillRect(w - 108 + i * 20, (h - bh) * 0.5, 11, bh);
            }
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('speaker_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const basePadGeo = makeLatheProfile([
        [0, 0],
        [L.rBot * 0.90, 0],
        [L.rBot * 0.96, 0.012 * S],
        [L.rBot * 0.98, 0.032 * S],
        [0, 0.032 * S]
    ], segRad);
    const basePad = markNamedPart(makeMesh('speaker_rubber_base', basePadGeo, matBase));
    basePad.position.set(0, L.speakerBaseY, 0);
    animGroup.add(basePad);

    const lowerCollarGeo = makeLatheProfile([
        [0, 0.024 * S],
        [L.rBot, 0.024 * S],
        [L.rBody * 0.96, 0.044 * S],
        [L.rBody * 0.985, 0.088 * S],
        [0, 0.088 * S]
    ], segRad);
    const lowerCollar = markNamedPart(makeMesh('speaker_lower_chassis', lowerCollarGeo, matShell));
    lowerCollar.position.set(0, L.speakerBaseY, 0);
    animGroup.add(lowerCollar);

    const lowerTrimGeo = makeLatheProfile([
        [0, 0.078 * S],
        [L.rBody * 0.996, 0.078 * S],
        [L.rBody * 1.004, 0.090 * S],
        [L.rBody * 0.996, 0.102 * S],
        [0, 0.102 * S]
    ], segRad);
    const lowerTrim = makeMesh('speaker_lower_trim_ring', lowerTrimGeo, matMetal);
    lowerTrim.position.set(0, L.speakerBaseY, 0);
    animGroup.add(lowerTrim);

    const yWrapBot = 0.094 * S;
    const yWrapTop = L.bodyH - 0.072 * S;
    const wrapMidY = (yWrapBot + yWrapTop) * 0.5;
    const fabricGeo = makeLatheProfile([
        [0, yWrapBot],
        [L.rBody * 0.985, yWrapBot],
        [L.rBody * 1.010, yWrapBot + (yWrapTop - yWrapBot) * 0.18],
        [L.rBody * 1.020, wrapMidY],
        [L.rBody * 1.006, yWrapTop - (yWrapTop - yWrapBot) * 0.16],
        [L.rTop * 1.035, yWrapTop],
        [0, yWrapTop]
    ], segRad);
    const fabricWrap = markNamedPart(makeMesh('speaker_acoustic_wrap', fabricGeo, matFabric));
    fabricWrap.position.set(0, L.speakerBaseY, 0);
    animGroup.add(fabricWrap);

    const upperTrimGeo = makeLatheProfile([
        [0, yWrapTop - 0.008 * S],
        [L.rTop * 1.045, yWrapTop - 0.008 * S],
        [L.rTop * 1.056, yWrapTop + 0.004 * S],
        [L.rTop * 1.040, yWrapTop + 0.016 * S],
        [0, yWrapTop + 0.016 * S]
    ], segRad);
    const upperTrim = makeMesh('speaker_upper_trim_ring', upperTrimGeo, matMetal);
    upperTrim.position.set(0, L.speakerBaseY, 0);
    animGroup.add(upperTrim);

    const topCapGeo = makeLatheProfile([
        [0, yWrapTop + 0.008 * S],
        [L.rTop * 1.030, yWrapTop + 0.008 * S],
        [L.rTop * 1.015, L.bodyH - 0.026 * S],
        [L.rTop * 0.940, L.bodyH - 0.004 * S],
        [L.rTop * 0.800, L.bodyH],
        [L.rRing + 0.012 * S, L.bodyH],
        [L.rDish, L.bodyH - 0.018 * S],
        [0, L.bodyH - 0.020 * S]
    ], segRad);
    const topCap = markNamedPart(makeMesh('speaker_top_deck', topCapGeo, matShell));
    topCap.position.set(0, L.speakerBaseY, 0);
    animGroup.add(topCap);

    const dishPadGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.92, 0],
        [L.rDish * 0.96, 0.008 * S],
        [0, 0.010 * S]
    ], segRad);
    const dishPad = markNamedPart(makeMesh('speaker_touch_pad', dishPadGeo, matBase));
    dishPad.position.set(0, L.speakerTopY - 0.022 * S, 0);
    animGroup.add(dishPad);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.speakerTopY - 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 10, segRad);
    const ledRingMesh = markNamedPart(makeMesh('speaker_ai_voice_ring', ledRingGeo, matGlow, false));
    ledRingMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ledRingMesh);
    ledRingGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const pip = makeMesh(`speaker_voice_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.cos(a) * L.rRing, 0.003 * S, Math.sin(a) * L.rRing);
        corePivot.add(pip);
    }
    pipGeo.dispose();

    const diffuserGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, segRad);
    const diffuserMesh = makeMesh('speaker_ring_diffuser', diffuserGeo, matGlass, false);
    diffuserMesh.rotation.x = Math.PI * 0.5;
    diffuserMesh.position.set(0, L.speakerTopY - 0.006 * S, 0);
    animGroup.add(diffuserMesh);
    diffuserGeo.dispose();

    const btnCapGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.020 * S, 0.005 * S, 2, roleProfile.smoothness);
    const btnVolMinus = makeMesh('speaker_btn_vol_minus', btnCapGeo, matMetal);
    btnVolMinus.position.set(-0.072 * S, L.speakerTopY - 0.011 * S, 0);
    const btnVolPlusH = makeMesh('speaker_btn_vol_plus_h', btnCapGeo, matMetal);
    btnVolPlusH.position.set(0.072 * S, L.speakerTopY - 0.011 * S, 0);
    const btnVolPlusV = makeMesh('speaker_btn_vol_plus_v', btnCapGeo, matMetal);
    btnVolPlusV.rotation.y = Math.PI * 0.5;
    btnVolPlusV.position.set(0.072 * S, L.speakerTopY - 0.011 * S, 0);
    animGroup.add(btnVolMinus, btnVolPlusH, btnVolPlusV);
    btnCapGeo.dispose();

    const actionBtnGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const btnAction = markNamedPart(makeMesh('speaker_btn_action', actionBtnGeo, matMetal));
    btnAction.position.set(0, L.speakerTopY - 0.015 * S, 0.068 * S);
    const btnMute = markNamedPart(makeMesh('speaker_btn_mute', actionBtnGeo, matMetal));
    btnMute.position.set(0, L.speakerTopY - 0.015 * S, -0.068 * S);
    animGroup.add(btnAction, btnMute);
    actionBtnGeo.dispose();

    const micPortGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + (i / 4) * Math.PI * 2;
        const rMic = L.rTop * 0.87;
        const mic = makeMesh(`speaker_mic_port_${i + 1}`, micPortGeo, matBase);
        mic.position.set(Math.cos(a) * rMic, L.speakerTopY - 0.004 * S, Math.sin(a) * rMic);
        animGroup.add(mic);
    }
    micPortGeo.dispose();

    const ribGeo = makeRoundedBox(0.012 * S, (yWrapTop - yWrapBot) * 0.86, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const rib = makeMesh(`speaker_acoustic_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.sin(a) * (L.rBody * 1.012), L.speakerBaseY + wrapMidY, Math.cos(a) * (L.rBody * 1.012));
        rib.rotation.y = a;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const oledW = 0.20 * S;
    const oledH = 0.11 * S;
    const oledD = 0.044 * S;
    const oledHousing = markNamedPart(makeMesh(
        'speaker_oled_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(oledW, oledH, oledD, 0.012 * S, 2, roleProfile.smoothness)),
        matMetal
    ));
    oledHousing.position.set(0, L.speakerBaseY + yWrapBot + (yWrapTop - yWrapBot) * 0.22, L.rBody * 0.96);
    animGroup.add(oledHousing);

    const matOled = makeCanvasDecal('mat_speaker_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B0F16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('09:42', 36, h * 0.44, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LISTENING...', 38, h * 0.78, w * 0.56);
        const bars = [0.38, 0.72, 0.92, 0.56, 0.80, 0.42];
        for (let i = 0; i < bars.length; i++) {
            const bh = (h - 68) * bars[i];
            ctx2d.fillRect(w - 164 + i * 23, h - 34 - bh, 14, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('speaker_oled_screen', oledHousing, matOled, [oledW * 0.84, oledH * 0.76], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh(
        'speaker_oled_glass',
        makeRoundedBox(oledW * 0.88, oledH * 0.80, 0.008 * S, 0.003 * S, 2, 2.5),
        matGlass,
        false
    );
    oledGlass.position.set(0, oledHousing.position.y, oledHousing.position.z + oledD * 0.5 + 0.008 * S);
    animGroup.add(oledGlass);

    const rearBayW = 0.16 * S;
    const rearBayH = 0.22 * S;
    const rearBayD = 0.046 * S;
    const rearBay = markNamedPart(makeMesh(
        'speaker_rear_io_bay',
        makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.018 * S, 0.022 * S, 0.006 * S),
        matBase
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.speakerBaseY + yWrapBot + (yWrapTop - yWrapBot) * 0.24, -L.rBody * 0.95);
    animGroup.add(rearBay);

    const rearVent = makeMesh(
        'speaker_bass_reflex_port',
        makeRoundedBox(0.10 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    rearVent.position.set(0, rearBay.position.y + 0.056 * S, rearBay.position.z - 0.008 * S);

    const usbcPort = makeMesh(
        'speaker_usbc_jack',
        makeRoundedBox(0.044 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    usbcPort.position.set(0, rearBay.position.y - 0.056 * S, rearBay.position.z - 0.008 * S);

    const micSwitch = markNamedPart(makeMesh(
        'speaker_rear_mic_switch',
        makeRoundedBox(0.052 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4),
        matMetal
    ));
    micSwitch.position.set(0, rearBay.position.y, rearBay.position.z - 0.012 * S);

    const muteDotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const muteDot = makeMesh('speaker_rear_mute_led', muteDotGeo, matMuteLed, false);
    muteDot.position.set(0.036 * S, rearBay.position.y, rearBay.position.z - 0.022 * S);
    muteDotGeo.dispose();

    const rearBadge = makeMesh(
        'speaker_rear_serial_plate',
        makeRoundedBox(0.12 * S, 0.038 * S, 0.024 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    rearBadge.position.set(0, L.speakerBaseY + 0.056 * S, -L.rBody * 0.96);
    animGroup.add(rearVent, usbcPort, micSwitch, muteDot, rearBadge);

    if (hasWaveRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.midY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const waveGeo = new THREE.TorusGeometry(L.rWave, 0.014 * S, 10, segRad);
        const waveRing = markNamedPart(makeMesh('speaker_acoustic_halo', waveGeo, matMetal));
        waveRing.rotation.set(Math.PI * 0.5 + 0.24, 0, -0.18);
        waveRing.userData.allowFloat = true;
        ringPivot.add(waveRing);
        waveGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const waveNode = makeMesh(`speaker_halo_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            waveNode.position.set(sgn * L.rWave, sgn * (-Math.sin(0.18) * L.rWave), 0);
            waveNode.userData.allowFloat = true;
            ringPivot.add(waveNode);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.speakerTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, {
        name: 'col_smart_speaker_main',
        type: hasPedestal ? 'box' : 'capsule',
        parentNode: animGroup,
        layer: 'prop'
    });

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