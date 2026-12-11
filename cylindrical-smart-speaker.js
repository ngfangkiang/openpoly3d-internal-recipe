// Asset: cylindrical_smart_speaker | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted cylindrical smart speaker with woven acoustic ribs, capacitive glass deck, rear I/O bay, optional plinth & orbital wave ring.
export const meta = {
    id: 'cylindrical_smart_speaker',
    name: 'Cylindrical Smart Speaker',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'smart_speaker', 'audio_device'],
    sceneTags: ['speaker', 'smart_home', 'audio', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_mesh', options: ['midnight_mesh', 'chalk_linen', 'terracotta_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.80, max: 1.32, step: 0.04 },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        hasAcousticRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Acoustic Hero',
            values: { colorway: 'midnight_mesh', accentColor: '', bodyHeight: 1.04, hasDisplayPlinth: true, hasAcousticRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Chalk Mini Desk Unit',
            values: { colorway: 'chalk_linen', accentColor: '', bodyHeight: 0.80, hasDisplayPlinth: false, hasAcousticRing: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Terracotta Studio Tower',
            values: { colorway: 'terracotta_studio', accentColor: '', bodyHeight: 1.32, hasDisplayPlinth: true, hasAcousticRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Voice Assistant Active',
            values: { colorway: 'midnight_mesh', accentColor: '#00E5FF', bodyHeight: 1.08, hasDisplayPlinth: true, hasAcousticRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Chalk Plinth Edition',
            values: { colorway: 'chalk_linen', accentColor: '#FF9E2C', bodyHeight: 0.96, hasDisplayPlinth: true, hasAcousticRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_anc_headphones', 'smart_home_hub_display', 'minimalist_charging_dock', 'studio_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_mesh', 'chalk_linen', 'terracotta_studio'], 'midnight_mesh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.80, 1.32, 1.04);
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const hasAcousticRing = options.hasAcousticRing !== undefined ? Boolean(options.hasAcousticRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasDisplayPlinth, hasAcousticRing, nightMode, scale: S });

    const PALETTES = {
        midnight_mesh: {
            fabric: '#2E3440',
            chassis: '#1E222A',
            metal: '#B8C4D0',
            plinth: '#232832',
            glass: '#181E28',
            glow: '#00E5FF'
        },
        chalk_linen: {
            fabric: '#E6E2DA',
            chassis: '#CFCAC0',
            metal: '#C8A46B',
            plinth: '#2B2E36',
            glass: '#262B34',
            glow: '#FF9E2C'
        },
        terracotta_studio: {
            fabric: '#B85A44',
            chassis: '#342A28',
            metal: '#D4A24C',
            plinth: '#262220',
            glass: '#1F1B1A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_mesh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasDisplayPlinth ? 0.14 * S : 0;
    const baseY = hasDisplayPlinth ? plinthH - 0.008 * S : 0.018 * S;
    const bodyH = bodyHeight * S;
    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.44 * S,
        baseY,
        bodyH,
        rBody: 0.275 * S,
        rBase: 0.245 * S,
        rTop: 0.258 * S,
        rDeck: 0.215 * S,
        topDeckY: baseY + bodyH,
        rearBayY: baseY + bodyH * 0.20,
        bassPortY: baseY + bodyH * 0.56,
        frontStatusY: baseY + bodyH * 0.82,
        frontBadgeY: baseY + bodyH * 0.18,
        rOrbitRing: 0.42 * S,
        orbitY: baseY + bodyH * 0.58,
        hasDisplayPlinth,
        hasAcousticRing
    });

    const matFabric = makeMat('mat_speaker_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matChassis = makeMat('mat_speaker_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_speaker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_speaker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_speaker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_mesh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_speaker_fabric) matByName.mat_speaker_fabric.color.set(p.fabric);
        if (matByName.mat_speaker_chassis) matByName.mat_speaker_chassis.color.set(p.chassis);
        if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
        if (matByName.mat_speaker_plinth) matByName.mat_speaker_plinth.color.set(p.plinth);
        if (matByName.mat_speaker_glass) matByName.mat_speaker_glass.color.set(p.glass);
        if (matByName.mat_speaker_glow) {
            matByName.mat_speaker_glow.color.set(g);
            setDayEmissive(matByName.mat_speaker_glow, g, 0.34);
            setNightEmissive(matByName.mat_speaker_glow, g, 1.55);
        }
    });

    let plinthMesh = null;
    if (L.hasDisplayPlinth) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.94, 0],
            [L.rPlinth, 0.018 * S],
            [L.rPlinth, L.plinthH - 0.024 * S],
            [L.rPlinth * 0.95, L.plinthH],
            [L.rBase + 0.045 * S, L.plinthH],
            [L.rBase + 0.032 * S, L.plinthH - 0.010 * S],
            [0, L.plinthH - 0.010 * S]
        ], 32);
        plinthMesh = markNamedPart(makeMesh('speaker_showcase_plinth', plinthGeo, matPlinth));
        animGroup.add(plinthMesh);

        const plinthRing = makeMesh('speaker_plinth_trim_ring', new THREE.TorusGeometry(L.rPlinth + 0.002 * S, 0.009 * S, 10, 32), matMetal);
        plinthRing.rotation.x = Math.PI * 0.5;
        plinthRing.position.set(0, L.plinthH * 0.52, 0);
        animGroup.add(plinthRing);

        const pFootGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const pFoot = makeMesh(`speaker_plinth_foot_${i + 1}`, pFootGeo, matMetal);
            pFoot.position.set(Math.cos(ang) * L.rPlinth * 0.78, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.78);
            pFoot.rotation.y = -ang;
            animGroup.add(pFoot);
        }
        pFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('speaker_plaque_bezel', makeRoundedBox(0.30 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_speaker_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AURA 360', 34, h * 0.36, w * 0.56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('SPATIAL AI AUDIO', 34, h * 0.70, w * 0.56);
            const bars = [0.35, 0.72, 0.95, 0.60, 0.85, 0.42];
            for (let b = 0; b < bars.length; b++) {
                const bh = h * 0.54 * bars[b];
                ctx2d.fillRect(w - 156 + b * 20, (h - bh) * 0.5, 11, bh);
            }
        }, {
            width: 512, height: 152,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('speaker_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const speakerGroup = animGroup;

    const footPadGeo = makeRoundedBox(0.062 * S, 0.024 * S, 0.062 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fPad = makeMesh(`speaker_iso_foot_${i + 1}`, footPadGeo, matChassis);
        fPad.position.set(Math.cos(ang) * L.rBase * 0.72, L.baseY - 0.004 * S, Math.sin(ang) * L.rBase * 0.72);
        fPad.rotation.y = -ang;
        speakerGroup.add(fPad);
    }
    footPadGeo.dispose();

    const baseSkirtGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase, 0.016 * S],
        [L.rBase * 1.03, 0.056 * S],
        [L.rBase * 0.96, 0.072 * S],
        [0, 0.072 * S]
    ], 28);
    const baseSkirt = markNamedPart(makeMesh('speaker_silicone_base', baseSkirtGeo, matChassis));
    baseSkirt.position.set(0, L.baseY, 0);
    speakerGroup.add(baseSkirt);

    const lowerCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.03, 0],
        [L.rBody * 0.97, 0.018 * S],
        [L.rBody * 0.97, 0.044 * S],
        [L.rBody * 0.92, 0.056 * S],
        [0, 0.056 * S]
    ], 28);
    const lowerCollar = markNamedPart(makeMesh('speaker_lower_collar', lowerCollarGeo, matMetal));
    lowerCollar.position.set(0, L.baseY + 0.048 * S, 0);
    speakerGroup.add(lowerCollar);

    const barrelGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rBody * 0.94, 0.04 * S],
        [L.rBody * 0.985, L.bodyH * 0.14],
        [L.rBody * 1.015, L.bodyH * 0.38],
        [L.rBody * 1.018, L.bodyH * 0.62],
        [L.rBody * 0.992, L.bodyH * 0.86],
        [L.rTop * 0.96, L.bodyH - 0.036 * S],
        [L.rDeck * 0.94, L.bodyH - 0.024 * S],
        [0, L.bodyH - 0.024 * S]
    ], 32);
    const acousticBarrel = markNamedPart(makeMesh('speaker_acoustic_body', barrelGeo, matFabric));
    acousticBarrel.position.set(0, L.baseY, 0);
    speakerGroup.add(acousticBarrel);

    const ribCount = 12;
    const ribH = L.bodyH * 0.74;
    const ribGeo = makeRoundedBox(0.022 * S, ribH, 0.018 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i * (Math.PI * 2 / ribCount)) + (Math.PI / ribCount);
        const rib = makeMesh(`speaker_acoustic_rib_${i + 1}`, ribGeo, matChassis);
        rib.position.set(Math.sin(ang) * (L.rBody * 1.008), L.baseY + L.bodyH * 0.50, Math.cos(ang) * (L.rBody * 1.008));
        rib.rotation.y = ang;
        speakerGroup.add(rib);
    }
    ribGeo.dispose();

    const waistRing = makeMesh('speaker_lower_accent_ring', new THREE.TorusGeometry(L.rBody * 0.995, 0.008 * S, 8, 32), matMetal);
    waistRing.rotation.x = Math.PI * 0.5;
    waistRing.position.set(0, L.baseY + L.bodyH * 0.12, 0);
    speakerGroup.add(waistRing);

    const badgeHousing = markNamedPart(makeMesh('speaker_front_badge_housing', makeRoundedBox(0.11 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.6), matMetal));
    badgeHousing.position.set(0, L.frontBadgeY, L.rBody * 0.992);
    speakerGroup.add(badgeHousing);
    const matBrandDecal = makeCanvasDecal('mat_speaker_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AURA', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 100 });
    mountSurfaceDecal('speaker_front_badge_face', badgeHousing, matBrandDecal, [0.088 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: speakerGroup
    });

    const statusBezel = markNamedPart(makeMesh('speaker_front_status_bezel', makeRoundedBox(0.145 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.5), matChassis));
    statusBezel.position.set(0, L.frontStatusY, L.rBody * 0.995);
    speakerGroup.add(statusBezel);
    const ledGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const xOff = (i - 1.5) * 0.028 * S;
        const led = makeMesh(`speaker_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(xOff, L.frontStatusY, L.rBody * 0.995 + 0.014 * S);
        speakerGroup.add(led);
    }
    ledGeo.dispose();

    const rearBay = markNamedPart(makeMesh('speaker_rear_io_bay', makeRecessedPanel(0.16 * S, 0.145 * S, 0.048 * S, 0.018 * S, 0.018 * S, 0.006 * S), matChassis));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.rearBayY, -(L.rBody + 0.008 * S));
    speakerGroup.add(rearBay);

    const rearPortZ = -(L.rBody + 0.017 * S);
    const usbPort = makeMesh('speaker_rear_usbc_port', makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4), matMetal);
    usbPort.position.set(0, L.rearBayY - 0.030 * S, rearPortZ);
    const muteTrack = makeMesh('speaker_rear_mute_track', makeRoundedBox(0.056 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.4), matPlinth);
    muteTrack.position.set(-0.026 * S, L.rearBayY + 0.022 * S, rearPortZ);
    const muteKnob = makeMesh('speaker_rear_mute_knob', makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
    muteKnob.position.set(-0.038 * S, L.rearBayY + 0.022 * S, rearPortZ - 0.006 * S);
    const btBtn = makeMesh('speaker_rear_bt_button', new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.018 * S, 12), matMetal);
    btBtn.rotation.x = Math.PI * 0.5;
    btBtn.position.set(0.036 * S, L.rearBayY + 0.022 * S, rearPortZ - 0.002 * S);
    speakerGroup.add(usbPort, muteTrack, muteKnob, btBtn);

    const bassPortGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.058 * S, 0.014 * S],
        [0.046 * S, 0.036 * S],
        [0.034 * S, 0.036 * S],
        [0.034 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 20);
    const bassPort = markNamedPart(makeMesh('speaker_rear_bass_port', bassPortGeo, matMetal));
    bassPort.rotation.x = -Math.PI * 0.5;
    bassPort.position.set(0, L.bassPortY, -(L.rBody - 0.006 * S));
    const bassBaffle = makeMesh('speaker_rear_bass_baffle', new THREE.CylinderGeometry(0.033 * S, 0.033 * S, 0.012 * S, 16), matPlinth);
    bassBaffle.rotation.x = Math.PI * 0.5;
    bassBaffle.position.set(0, L.bassPortY, -(L.rBody + 0.012 * S));
    speakerGroup.add(bassPort, bassBaffle);

    const crownBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rTop * 0.94, 0],
        [L.rTop * 1.02, 0.018 * S],
        [L.rTop * 1.01, 0.046 * S],
        [L.rDeck * 1.05, 0.056 * S],
        [L.rDeck * 0.99, 0.042 * S],
        [0, 0.042 * S]
    ], 32);
    const crownBezel = markNamedPart(makeMesh('speaker_top_crown_bezel', crownBezelGeo, matMetal));
    crownBezel.position.set(0, L.topDeckY - 0.046 * S, 0);
    speakerGroup.add(crownBezel);

    const touchDeckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, 0.016 * S],
        [L.rDeck * 0.96, 0.022 * S],
        [0, 0.022 * S]
    ], 32);
    const touchDeck = markNamedPart(makeMesh('speaker_top_touch_deck', touchDeckGeo, matGlass));
    touchDeck.position.set(0, L.topDeckY - 0.012 * S, 0);
    speakerGroup.add(touchDeck);

    const ledRing = markNamedPart(makeMesh('speaker_top_led_ring', new THREE.TorusGeometry(L.rDeck * 0.94, 0.011 * S, 10, 32), matGlow, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.topDeckY + 0.008 * S, 0);
    speakerGroup.add(ledRing);

    const matTouchUi = makeCanvasDecal('mat_speaker_touch_ui', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx + w * 0.22 - 20, cy);
        ctx2d.lineTo(cx + w * 0.22 + 20, cy);
        ctx2d.moveTo(cx + w * 0.22, cy - 20);
        ctx2d.lineTo(cx + w * 0.22, cy + 20);
        ctx2d.moveTo(cx - w * 0.22 - 20, cy);
        ctx2d.lineTo(cx - w * 0.22 + 20, cy);
        ctx2d.stroke();

        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.23, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(cx - 18, cy + h * 0.21, 36, 10);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const touchDecalSize = L.rDeck * 1.62;
    mountSurfaceDecal('speaker_top_touch_decal', touchDeck, matTouchUi, [touchDecalSize, touchDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: speakerGroup
    });

    const micGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const mic = makeMesh(`speaker_farfield_mic_${i + 1}`, micGeo, matChassis);
        mic.position.set(Math.cos(ang) * (L.rTop * 0.94), L.topDeckY + 0.007 * S, Math.sin(ang) * (L.rTop * 0.94));
        speakerGroup.add(mic);
    }
    micGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', speakerGroup, [0, L.topDeckY + 0.022 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const dialBase = makeMesh('speaker_core_dial_base', makeLatheProfile([
        [0, -0.014 * S],
        [0.056 * S, -0.014 * S],
        [0.058 * S, 0.008 * S],
        [0.044 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 18), matMetal);
    const dialPrism = makeMesh('speaker_core_pulse_prism', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
    dialPrism.position.set(0, 0.038 * S, 0);
    corePivot.add(dialBase, dialPrism);

    if (L.hasAcousticRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', speakerGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'acoustic_ring_offset', { rot: [0.30, 0, -0.18] });
        const waveRing = makeMesh('speaker_acoustic_orbit_ring', new THREE.TorusGeometry(L.rOrbitRing, 0.014 * S, 10, 36), matMetal);
        waveRing.rotation.x = Math.PI * 0.5;
        waveRing.userData.allowFloat = true;
        ringOffset.add(waveRing);

        const nodeGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const node = makeMesh(`speaker_acoustic_node_${i + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rOrbitRing, 0, Math.sin(ang) * L.rOrbitRing);
            node.userData.allowFloat = true;
            ringOffset.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', speakerGroup, [0, L.topDeckY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_speaker_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider([baseSkirt, acousticBarrel, crownBezel], {
        name: 'col_speaker_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop'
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