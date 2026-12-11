// Asset: headset_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted desktop RGB headset stand with weighted tray plinth, optional USB-C/DAC hub & rear cable guide.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'headset_stand',
    name: 'Studio RGB Headset Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'headset_dock', 'usb_hub'],
    sceneTags: ['headset_stand', 'desk', 'audio', 'ecommerce', 'product', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_aluminum', options: ['obsidian_aluminum', 'walnut_brass', 'arctic_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.88, max: 1.24, step: 0.06 },
        hasUsbHub: { type: 'boolean', group: 'structure', default: true },
        hasRearCableGuide: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pro Hub',
            values: { colorway: 'obsidian_aluminum', accentColor: '', standHeight: 1.05, hasUsbHub: true, hasRearCableGuide: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic Minimal Stand',
            values: { colorway: 'arctic_silver', accentColor: '', standHeight: 0.88, hasUsbHub: false, hasRearCableGuide: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Walnut Studio',
            values: { colorway: 'walnut_brass', accentColor: '', standHeight: 1.24, hasUsbHub: true, hasRearCableGuide: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night RGB Desk Mode',
            values: { colorway: 'obsidian_aluminum', accentColor: '#00E5FF', standHeight: 1.11, hasUsbHub: true, hasRearCableGuide: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Walnut Cable Dock',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 1.00, hasUsbHub: false, hasRearCableGuide: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['studio_headphones', 'desk_audio_interface', 'condenser_boom_mic', 'mechanical_macro_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_aluminum', 'walnut_brass', 'arctic_silver'], 'obsidian_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.88, 1.24, 1.05);
    const hasUsbHub = options.hasUsbHub !== undefined ? Boolean(options.hasUsbHub) : true;
    const hasRearCableGuide = options.hasRearCableGuide !== undefined ? Boolean(options.hasRearCableGuide) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasUsbHub, hasRearCableGuide, nightMode, scale: S });

    const PALETTES = {
        obsidian_aluminum: { body: '#2C323C', metal: '#8E9AA8', rubber: '#1F232A', trim: '#3D4552', glass: '#8FD3F4', glow: '#00E5FF' },
        walnut_brass: { body: '#7A5030', metal: '#D4A24C', rubber: '#2B2420', trim: '#56361E', glass: '#FFE0B2', glow: '#FF9E2C' },
        arctic_silver: { body: '#DCE3EB', metal: '#B8C4D0', rubber: '#38404A', trim: '#BAC5D1', glass: '#B5E8FF', glow: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.13 * S;
    const footH = 0.022 * S;
    const plinthBaseY = footH * 0.65;
    const plinthTopY = plinthBaseY + plinthH;
    const cradleY = standHeight * S;
    const cradleArchLift = 0.068 * S;

    const L = strictLayout({
        S,
        plinthW: 0.56 * S,
        plinthH,
        plinthD: 0.52 * S,
        footH,
        plinthBaseY,
        plinthTopY,
        stemZ: -0.075 * S,
        cradleY,
        cradleHalfW: 0.24 * S,
        cradleArchLift,
        cradleTopY: cradleY + cradleArchLift + 0.032 * S,
        rCollar: 0.095 * S,
        rJack: 0.014 * S,
        rDial: 0.036 * S
    });

    const matBody = makeMat('mat_stand_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: colorway === 'walnut_brass' ? 0.08 : 0.42,
        hdrMetalness: colorway === 'walnut_brass' ? 0.12 : 0.82, hdrClearcoat: 0.35,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'metal'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_stand_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_glass) matByName.mat_stand_glass.color.set(p.glass);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.34);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
        if (matByName.mat_stand_plaque_decal) {
            setDayEmissive(matByName.mat_stand_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_stand_plaque_decal, g, 1.25);
        }
    });

    // 1. Weighted Plinth, Anti-Slip Feet & Catch-All Tray
    const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * L.plinthW * 0.38, L.footH * 0.5, sz * L.plinthD * 0.37);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'stand_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6, 0.96),
        matBody
    ));
    plinthBase.position.set(0, L.plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const rgbCore = makeMesh(
        'stand_rgb_core',
        makeRoundedBox(L.plinthW + 0.010 * S, 0.018 * S, L.plinthD + 0.010 * S, 0.030 * S, 2, 2.6),
        matGlow, false
    );
    rgbCore.position.set(0, L.plinthBaseY + L.plinthH * 0.30, 0);
    const rgbDiffuser = makeMesh(
        'stand_rgb_diffuser',
        makeRoundedBox(L.plinthW + 0.018 * S, 0.026 * S, L.plinthD + 0.018 * S, 0.034 * S, 2, 2.6),
        matGlass, false
    );
    rgbDiffuser.position.set(0, L.plinthBaseY + L.plinthH * 0.30, 0);
    animGroup.add(rgbCore, rgbDiffuser);

    const plinthTray = markNamedPart(makeMesh(
        'stand_plinth_tray',
        makeRecessedPanel(L.plinthW * 0.84, 0.034 * S, L.plinthD * 0.82, 0.036 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    ));
    plinthTray.position.set(0, L.plinthTopY + 0.008 * S, 0);
    const trayLiner = makeMesh(
        'stand_tray_liner',
        makeRoundedBox(L.plinthW * 0.68, 0.012 * S, L.plinthD * 0.64, 0.005 * S, 2, 2.4),
        matRubber
    );
    trayLiner.position.set(0, L.plinthTopY + 0.009 * S, 0.012 * S);
    animGroup.add(plinthTray, trayLiner);

    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`stand_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * L.plinthW * 0.43, L.plinthTopY + 0.002 * S, sz * L.plinthD * 0.42);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Rear always-on power-in recessed port (ensures back_34 detail across all presets)
    const rearPowerBay = makeMesh(
        'stand_rear_power_bay',
        makeRecessedPanel(0.14 * S, 0.056 * S, 0.026 * S, 0.014 * S, 0.016 * S, 0.005 * S),
        matRubber
    );
    rearPowerBay.rotation.y = Math.PI;
    rearPowerBay.position.set(0, L.plinthBaseY + L.plinthH * 0.58, -L.plinthD * 0.5 + 0.002 * S);
    const rearPowerPort = makeMesh(
        'stand_rear_power_port',
        makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.5),
        matMetal
    );
    rearPowerPort.position.set(0, L.plinthBaseY + L.plinthH * 0.58, -L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(rearPowerBay, rearPowerPort);

    // 2. Optional Front Recessed USB-C & Audio DAC Hub + OLED Status Plaque
    if (hasUsbHub) {
        const hubBezel = markNamedPart(makeMesh(
            'stand_hub_bezel',
            makeRoundedBox(0.28 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(hubBezel, plinthBase, '+z', 0.014 * S, [0, 0.006 * S, 0], animGroup);

        const hubBay = makeMesh(
            'stand_hub_bay',
            makeRecessedPanel(0.24 * S, 0.046 * S, 0.022 * S, 0.012 * S, 0.014 * S, 0.004 * S),
            matRubber
        );
        mountOnBounds(hubBay, hubBezel, '+z', 0.008 * S, [0, -0.004 * S, 0], animGroup);

        const usbcGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.006 * S, 2, 2.5);
        for (const [idx, ox] of [-0.068 * S, -0.014 * S].entries()) {
            const port = makeMesh(`stand_port_usbc_${idx + 1}`, usbcGeo, matMetal);
            port.position.set(ox, hubBay.position.y, hubBay.position.z + 0.004 * S);
            animGroup.add(port);
        }
        usbcGeo.dispose();

        const jackGeo = new THREE.CylinderGeometry(L.rJack, L.rJack, 0.018 * S, 12);
        const jackRing = makeMesh('stand_port_jack', jackGeo, matMetal);
        jackRing.rotation.x = Math.PI * 0.5;
        jackRing.position.set(0.056 * S, hubBay.position.y, hubBay.position.z + 0.006 * S);
        animGroup.add(jackRing);
        jackGeo.dispose();

        const oledHousing = markNamedPart(makeMesh(
            'stand_oled_housing',
            makeRoundedBox(0.22 * S, 0.054 * S, 0.032 * S, 0.009 * S, 2, 2.6),
            matRubber
        ));
        oledHousing.position.set(0, L.plinthTopY + 0.032 * S, L.plinthD * 0.38);
        animGroup.add(oledHousing);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E131B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('DAC 24-BIT', 32, 68, w - 180);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('USB-C  96kHz', 32, 118, w - 180);
            for (let b = 0; b < 5; b++) {
                const bh = 24 + b * 14;
                ctx2d.fillStyle = b >= 4 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(w - 132 + b * 22, 128 - bh, 14, bh);
            }
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_oled_plaque', oledHousing, matPlaque, [0.19 * S, 0.040 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 3. Pedestal Collar, Rotary RGB Control Core & Swept Anodized Spine
    const collarMesh = markNamedPart(makeMesh(
        'stand_stem_collar',
        makeLatheProfile([
            [0, 0],
            [L.rCollar * 1.12, 0],
            [L.rCollar * 1.05, 0.024 * S],
            [L.rCollar * 0.84, 0.060 * S],
            [L.rCollar * 0.72, 0.078 * S],
            [0, 0.078 * S]
        ], 18),
        matMetal
    ));
    collarMesh.position.set(0, L.plinthTopY - 0.004 * S, L.stemZ);
    animGroup.add(collarMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY + 0.044 * S, L.stemZ + L.rCollar * 0.92], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.7 }
    }));
    const dialJewel = makeMesh(
        'stand_core_dial',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDial, 0))),
        matGlow, false
    );
    dialJewel.scale.set(1.0, 0.72, 0.72);
    corePivot.add(dialJewel);

    const spineStartY = L.plinthTopY + 0.020 * S;
    const spineEndY = L.cradleY - 0.012 * S;
    const spineSpanY = spineEndY - spineStartY;
    const spinePts = [
        [0, spineStartY, L.stemZ],
        [0, spineStartY + spineSpanY * 0.34, L.stemZ - 0.036 * S],
        [0, spineStartY + spineSpanY * 0.72, L.stemZ - 0.018 * S],
        [0, spineEndY, 0.006 * S]
    ];
    const spineMain = markNamedPart(makeMesh(
        'stand_spine_main',
        makeLoftSurface(spinePts, [
            { t: 0.0, profile: 'rect', scaleX: 0.054 * S, scaleY: 0.042 * S },
            { t: 0.35, profile: 'rect', scaleX: 0.046 * S, scaleY: 0.036 * S },
            { t: 0.75, profile: 'rect', scaleX: 0.042 * S, scaleY: 0.034 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.048 * S, scaleY: 0.038 * S }
        ], { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }),
        matBody
    ));
    animGroup.add(spineMain);

    for (const sx of [-1, 1]) {
        const railPts = spinePts.map(([px, py, pz]) => [px + sx * 0.043 * S, py, pz]);
        const rail = makeMesh(
            `stand_spine_rail_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube(railPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.013 * S], 16, 8, { profile: 'd_trim', normalHint: [sx, 0, 0] }),
            matMetal
        );
        animGroup.add(rail);
    }

    const ledPts = spinePts.slice(0, 3).map(([px, py, pz], idx) => [px, py + (idx === 0 ? 0.055 * S : 0), pz + 0.035 * S]);
    ledPts.push([0, spineEndY - 0.045 * S, 0.036 * S]);
    const spineLedCore = makeMesh(
        'stand_spine_led_core',
        makeTaperedTube(ledPts, 0.008 * S, 14, 6, { profile: 'rect', normalHint: [0, 0, 1] }),
        matGlow, false
    );
    const spineLedLens = makeMesh(
        'stand_spine_led_lens',
        makeTaperedTube(ledPts.map(([px, py, pz]) => [px, py, pz + 0.004 * S]), 0.012 * S, 14, 6, { profile: 'rect', normalHint: [0, 0, 1] }),
        matGlass, false
    );
    animGroup.add(spineLedCore, spineLedLens);

    // 4. Upper Yoke & Contoured Arched Headband Cradle (widthHint: [0, 0, 1])
    const yokeCollar = markNamedPart(makeMesh(
        'stand_yoke_collar',
        makeRoundedBox(0.14 * S, 0.052 * S, 0.11 * S, 0.014 * S, 2, 2.5),
        matMetal
    ));
    yokeCollar.position.set(0, L.cradleY - 0.010 * S, 0.004 * S);
    animGroup.add(yokeCollar);

    const cradleArchPts = [];
    const cushionPts = [];
    const archSamples = 9;
    for (let i = 0; i <= archSamples; i++) {
        const u = (i / archSamples) * 2 - 1;
        const ax = u * L.cradleHalfW;
        const ay = L.cradleY + L.cradleArchLift * (1 - u * u);
        cradleArchPts.push([ax, ay, 0.006 * S]);
        cushionPts.push([ax * 0.94, ay + 0.015 * S, 0.006 * S]);
    }

    const cradleArch = markNamedPart(makeMesh(
        'stand_cradle_arch',
        makeTaperedTube(cradleArchPts, 0.020 * S, 20, 10, {
            profile: 'strap', aspect: 3.4, widthHint: [0, 0, 1]
        }),
        matMetal
    ));
    const cradleCushion = markNamedPart(makeMesh(
        'stand_cradle_cushion',
        makeTaperedTube(cushionPts, 0.016 * S, 20, 10, {
            profile: 'strap', aspect: 3.0, widthHint: [0, 0, 1]
        }),
        matRubber
    ));
    animGroup.add(cradleArch, cradleCushion);

    const lipGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.146 * S, 0.009 * S, 2, 2.5);
    const yokeBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        const lip = makeMesh(`stand_cradle_lip_${sx > 0 ? 'l' : 'r'}`, lipGeo, matBody);
        lip.position.set(sx * (L.cradleHalfW + 0.006 * S), L.cradleY + 0.010 * S, 0.006 * S);
        lip.rotation.z = -sx * 0.24;
        animGroup.add(lip);

        makeStrutBetween(
            `stand_yoke_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.042 * S, L.cradleY - 0.024 * S, 0.004 * S],
            [sx * L.cradleHalfW * 0.56, L.cradleY + L.cradleArchLift * 0.64, 0.006 * S],
            [0.013 * S, 0.011 * S], matMetal, { embed: 0.012 * S, parent: animGroup }
        );

        const capBolt = makeMesh(`stand_cradle_bolt_${sx > 0 ? 'l' : 'r'}`, yokeBoltGeo, matMetal);
        capBolt.rotation.z = Math.PI * 0.5;
        capBolt.position.set(sx * 0.072 * S, L.cradleY - 0.010 * S, 0.004 * S);
        animGroup.add(capBolt);
    }
    lipGeo.dispose();
    yokeBoltGeo.dispose();

    // 5. Optional Rear Cable-Routing Channel, Clips & Coiled-Cable Hook
    if (hasRearCableGuide) {
        const rearChannel = markNamedPart(makeMesh(
            'stand_rear_channel',
            makeRecessedPanel(0.074 * S, spineSpanY * 0.58, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S),
            matTrim
        ));
        rearChannel.rotation.y = Math.PI;
        rearChannel.position.set(0, spineStartY + spineSpanY * 0.44, L.stemZ - 0.056 * S);
        animGroup.add(rearChannel);

        const clipGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4);
        for (const [idx, yFrac] of [0.28, 0.62].entries()) {
            const clip = makeMesh(`stand_cable_clip_${idx + 1}`, clipGeo, matRubber);
            clip.position.set(0, spineStartY + spineSpanY * yFrac, L.stemZ - 0.062 * S);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const hookY = L.cradleY - 0.065 * S;
        const hookArm = markNamedPart(makeMesh(
            'stand_rear_hook_arm',
            makeTaperedTube([
                [0, hookY, -0.012 * S],
                [0, hookY - 0.006 * S, -0.085 * S],
                [0, hookY + 0.032 * S, -0.118 * S]
            ], [0.014 * S, 0.012 * S, 0.011 * S], 12, 8),
            matMetal
        ));
        const hookTip = makeMesh(
            'stand_rear_hook_tip',
            makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5),
            matRubber
        );
        hookTip.position.set(0, hookY + 0.034 * S, -0.120 * S);
        animGroup.add(hookArm, hookTip);
    }

    // 6. Standard Showcase & Functional Sockets + Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.cradleTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.cradleTopY, 0.006 * S], [0, 0, 0], { accepts: ['hat', 'helmet', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.016 * S, L.plinthD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthBase, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([spineMain, cradleArch], { name: 'col_stand_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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