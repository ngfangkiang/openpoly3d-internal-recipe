// Asset: acoustic_ukulele | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted acoustic concert ukulele with geared tuners, 14-fret neck, optional A-frame stand & clip-on OLED tuner.
// Silhouette: figure-8 koa/mahogany soundbox, rosette & luthier label, arched backstrip, crown headstock.

export const meta = {
    id: 'acoustic_ukulele',
    name: 'Acoustic Concert Ukulele',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['musical_instrument', 'stage_prop', 'surface_placement'],
    sceneTags: ['ukulele', 'music', 'instrument', 'acoustic', 'wood', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'koa_honey',
            options: ['koa_honey', 'mahogany_vintage', 'surf_mint']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        neckScale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.18,
            step: 0.05
        },
        hasStand: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasClipTuner: {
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
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Koa Concert Hero',
            values: { colorway: 'koa_honey', accentColor: '', neckScale: 1.0, hasStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Soprano Standalone',
            values: { colorway: 'mahogany_vintage', accentColor: '', neckScale: 0.85, hasStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tenor Stage Rig',
            values: { colorway: 'koa_honey', accentColor: '#00E5FF', neckScale: 1.18, hasStand: true, hasClipTuner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Stage Night Tuner',
            values: { colorway: 'mahogany_vintage', accentColor: '#00E5FF', neckScale: 1.05, hasStand: true, hasClipTuner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Surf Mint Acoustic',
            values: { colorway: 'surf_mint', accentColor: '#FF9E2C', neckScale: 0.95, hasStand: true, hasClipTuner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acoustic_guitar_stand', 'vintage_tube_amp', 'stage_microphone_stand', 'cajon_percussion_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['koa_honey', 'mahogany_vintage', 'surf_mint'], 'koa_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckScale = clamp(options.neckScale, 0.85, 1.18, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckScale, hasStand, hasClipTuner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        koa_honey: {
            body: '#B8743B',
            sideWood: '#8E5326',
            fretboard: '#3E271A',
            binding: '#F4E7CE',
            hardware: '#D4A24C',
            pickguard: '#5A2414',
            standWood: '#7A4F2B',
            glow: '#00E5FF'
        },
        mahogany_vintage: {
            body: '#7B3C22',
            sideWood: '#5A2A16',
            fretboard: '#2B1B14',
            binding: '#EDE0C4',
            hardware: '#C4CFD8',
            pickguard: '#381B12',
            standWood: '#4E311E',
            glow: '#FF9E2C'
        },
        surf_mint: {
            body: '#63B8A6',
            sideWood: '#499183',
            fretboard: '#4A3122',
            binding: '#FFF6E5',
            hardware: '#D8E2EC',
            pickguard: '#D97B48',
            standWood: '#C9A474',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.koa_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: 0.285 * S,
        lowerW: 0.210 * S,
        waistW: 0.130 * S,
        upperW: 0.156 * S,
        bodyD: 0.068 * S,
        bodyBevel: 0.008 * S,
        rHole: 0.030 * S,
        neckLen: 0.205 * neckScale * S,
        neckWBase: 0.045 * S,
        neckWNut: 0.035 * S,
        neckThick: 0.020 * S,
        fretboardThick: 0.006 * S,
        headLen: 0.104 * S,
        headW: 0.064 * S,
        headThick: 0.014 * S,
        standLiftY: hasStand ? 0.062 * S : 0.0,
        standTiltX: hasStand ? -0.19 : 0.0,
        standW: 0.230 * S,
        standH: 0.345 * S,
        standD: 0.220 * S
    });

    const matBodyWood = makeMat('mat_uke_body', 'wood_natural', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.03,
        clearcoat: 0.32,
        clearcoatRoughness: 0.28,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matSideWood = makeMat('mat_uke_side', 'wood_natural', {
        color: pal.sideWood,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matFretboard = makeMat('mat_uke_fretboard', 'wood_natural', {
        color: pal.fretboard,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matCavity = makeMat('mat_uke_cavity', 'wood_natural', {
        color: '#22140D',
        roughness: 0.90,
        metalness: 0.0
    });
    const matBinding = makeMat('mat_uke_binding', 'secondary_trim', {
        color: pal.binding,
        roughness: 0.36,
        metalness: 0.04
    });
    const matHardware = makeMat('mat_uke_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFretWire = makeMat('mat_uke_fretwire', 'metal_hardware', {
        color: '#D2DCE6',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matPearloid = makeMat('mat_uke_pearloid', 'primary_surface', {
        color: '#FFF8EC',
        roughness: 0.20,
        metalness: 0.12
    });
    const matStrings = makeMat('mat_uke_strings', 'secondary_trim', {
        color: '#F4F1EA',
        roughness: 0.30,
        metalness: 0.08
    });
    const matPickguard = makeMat('mat_uke_pickguard', 'primary_surface', {
        color: pal.pickguard,
        roughness: 0.16,
        metalness: 0.04,
        clearcoat: 0.45,
        clearcoatRoughness: 0.14
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood,
        roughness: 0.70,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matRubber = makeMat('mat_uke_rubber', 'secondary_trim', {
        color: '#282C33',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matLed = makeMat('mat_uke_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const luthierLabelDecal = makeCanvasDecal('decal_uke_label', (ctx, w, h) => {
        ctx.fillStyle = '#F3E5C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C5A2B';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C98A3A';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2B15';
        ctx.font = `bold ${Math.round(h * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY', w * 0.5, h * 0.43, w * 0.72);
        ctx.font = `bold ${Math.round(h * 0.085)}px sans-serif`;
        ctx.fillStyle = '#7A4620';
        ctx.fillText('LUTHIER', w * 0.5, h * 0.56, w * 0.68);
        ctx.font = `${Math.round(h * 0.065)}px sans-serif`;
        ctx.fillStyle = '#8C5A2B';
        ctx.fillText('CONCERT SERIES', w * 0.5, h * 0.68, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });

    const headstockLogoDecal = makeCanvasDecal('decal_uke_headlogo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6E6C2';
        ctx.lineWidth = h * 0.09;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.74);
        ctx.quadraticCurveTo(w * 0.5, h * 0.52, w * 0.84, h * 0.74);
        ctx.stroke();
        ctx.fillStyle = '#F6E6C2';
        ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ALOHA', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

    const tunerScreenDecal = makeCanvasDecal('decal_tuner_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        const bars = 9;
        for (let i = 0; i < bars; i++) {
            const bx = w * (0.12 + i * 0.095);
            const isCenter = i === 4;
            const bh = isCenter ? h * 0.34 : h * (0.14 + (4 - Math.abs(i - 4)) * 0.03);
            ctx.fillStyle = isCenter ? '#35F29E' : (Math.abs(i - 4) <= 1 ? '#00E5FF' : '#2C3E50');
            ctx.fillRect(bx - w * 0.03, h * 0.44 - bh, w * 0.06, bh);
        }
        ctx.fillStyle = '#35F29E';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('A 440', w * 0.5, h * 0.82, w * 0.84);
    }, {
        width: 256,
        height: 160,
        transparent: false,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.koa_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_uke_body) matByName.mat_uke_body.color.set(p.body);
        if (matByName.mat_uke_side) matByName.mat_uke_side.color.set(p.sideWood);
        if (matByName.mat_uke_fretboard) matByName.mat_uke_fretboard.color.set(p.fretboard);
        if (matByName.mat_uke_binding) matByName.mat_uke_binding.color.set(p.binding);
        if (matByName.mat_uke_hardware) matByName.mat_uke_hardware.color.set(p.hardware);
        if (matByName.mat_uke_pickguard) matByName.mat_uke_pickguard.color.set(p.pickguard);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_uke_led) {
            matByName.mat_uke_led.color.set(g);
            setDayEmissive(matByName.mat_uke_led, g, 0.20);
            setNightEmissive(matByName.mat_uke_led, g, 1.55);
        }
        if (matByName.decal_tuner_oled) {
            setDayEmissive(matByName.decal_tuner_oled, g, 0.35);
            setNightEmissive(matByName.decal_tuner_oled, g, 1.35);
        }
    });

    // Instrument root assembly (tilted back when resting on stand, upright when standalone)
    const ukeGroup = makeGroup('ukulele_instrument_group');
    ukeGroup.position.set(0, L.standLiftY, hasStand ? 0.018 * S : 0);
    ukeGroup.rotation.x = L.standTiltX;
    animGroup.add(ukeGroup);

    // 1. Primary Soundbox (Parametric Figure-8 Contour)
    const bodyPts = [];
    const bindPts = [];
    const halfSamples = 20;
    const evalHalfW = (t) => {
        const low = Math.exp(-Math.pow((t - 0.26) / 0.24, 2)) * (L.lowerW * 0.5);
        const up = Math.exp(-Math.pow((t - 0.78) / 0.20, 2)) * (L.upperW * 0.5);
        const waistPinch = Math.exp(-Math.pow((t - 0.56) / 0.11, 2)) * (L.lowerW * 0.16);
        const capEnv = Math.sin(Math.PI * Math.pow(t, 0.88));
        return Math.max(0.008 * S, (low + up - waistPinch) * (0.48 + 0.56 * capEnv));
    };
    for (let i = 0; i <= halfSamples; i++) {
        const t = i / halfSamples;
        const y = t * L.bodyH;
        const hw = (i === 0 || i === halfSamples) ? 0.002 * S : evalHalfW(t);
        bodyPts.push([hw, y]);
        bindPts.push([hw + 0.0035 * S, y]);
    }
    for (let i = halfSamples - 1; i >= 1; i--) {
        const t = i / halfSamples;
        const y = t * L.bodyH;
        const hw = evalHalfW(t);
        bodyPts.push([-hw, y]);
        bindPts.push([-(hw + 0.0035 * S), y]);
    }

    const bodyGeo = makeBeveledExtrude(bodyPts, L.bodyD, L.bodyBevel, {
        axis: 'z',
        bevelDepth: L.bodyBevel,
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.10
    });
    const bodyMesh = markNamedPart(makeMesh('uke_soundbox_body', bodyGeo, matBodyWood));
    ukeGroup.add(bodyMesh);

    const zFront = L.bodyD * 0.5 + L.bodyBevel;
    const zBack = -(L.bodyD * 0.5 + L.bodyBevel);

    // Front & rear cream binding rims (stepped cleanly in Z from faces to prevent coplanar overlap)
    const bindGeo = makeBeveledExtrude(bindPts, 0.006 * S, 0.002 * S, {
        axis: 'z',
        bevelDepth: 0.002 * S,
        bevelSegments: 1,
        smoothBevel: true
    });
    const frontBind = makeMesh('uke_binding_front', bindGeo, matBinding);
    frontBind.position.set(0, 0, L.bodyD * 0.5 - 0.002 * S);
    const backBind = makeMesh('uke_binding_back', bindGeo, matBinding);
    backBind.position.set(0, 0, -(L.bodyD * 0.5 - 0.002 * S));
    ukeGroup.add(frontBind, backBind);
    bindGeo.dispose();

    // Rear bookmatch spine strip & strap buttons (Back 3/4 detail)
    const backStrip = markNamedPart(makeMesh('uke_back_spine_strip', makeRoundedBox(0.010 * S, L.bodyH * 0.86, 0.006 * S, 0.002 * S, 1, 2.5), matBinding));
    backStrip.position.set(0, L.bodyH * 0.5, zBack - 0.0015 * S);
    ukeGroup.add(backStrip);

    const strapBtnGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.005 * S, 0.004 * S], [0.003 * S, 0.006 * S],
        [0.0065 * S, 0.009 * S], [0.0055 * S, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const botStrapBtn = makeMesh('uke_strap_button_bot', strapBtnGeo, matHardware);
    botStrapBtn.rotation.x = Math.PI;
    botStrapBtn.position.set(0, 0.004 * S, 0);
    ukeGroup.add(botStrapBtn);

    // 2. Soundhole, Rosette & Maker Label
    const holeY = L.bodyH * 0.62;
    const holeCupGeo = makeLatheProfile([
        [0, 0], [L.rHole * 0.96, 0], [L.rHole * 0.98, 0.006 * S],
        [L.rHole * 1.16, 0.006 * S], [L.rHole * 1.16, 0.002 * S], [L.rHole * 0.96, 0.002 * S]
    ], 24);
    const holeCup = markNamedPart(makeMesh('uke_soundhole_cavity', holeCupGeo, matCavity));
    holeCup.rotation.x = Math.PI * 0.5;
    holeCup.position.set(0, holeY, zFront - 0.003 * S);
    ukeGroup.add(holeCup);
    holeCupGeo.dispose();

    const rosetteRing = markNamedPart(makeMesh('uke_rosette_ring', new THREE.TorusGeometry(L.rHole * 1.08, 0.0032 * S, 8, 28), matBinding));
    rosetteRing.position.set(0, holeY, zFront + 0.001 * S);
    const rosetteInner = makeMesh('uke_rosette_inlay', new THREE.TorusGeometry(L.rHole * 1.20, 0.0018 * S, 6, 28), matSideWood);
    rosetteInner.position.set(0, holeY, zFront + 0.0005 * S);
    ukeGroup.add(rosetteRing, rosetteInner);

    // Recessed label disc mounted inside soundhole for unobstructed circular decal
    const labelDisc = makeMesh('uke_label_disc', new THREE.CylinderGeometry(L.rHole * 0.84, L.rHole * 0.84, 0.002 * S, 20), matCavity);
    labelDisc.rotation.x = Math.PI * 0.5;
    labelDisc.position.set(0, holeY, zFront + 0.0005 * S);
    ukeGroup.add(labelDisc);
    mountSurfaceDecal('uke_luthier_label', labelDisc, luthierLabelDecal, [L.rHole * 1.48, L.rHole * 1.48], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0025 * S,
        parent: ukeGroup
    });

    // 3. Acoustic Bridge & Saddle
    const bridgeY = L.bodyH * 0.30;
    const bridgeW = 0.088 * S;
    const bridgeH = 0.024 * S;
    const bridgeBase = markNamedPart(makeMesh('uke_bridge_base', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, bridgeH, 0.011 * S, 0.003 * S, 2, 2.4)), matFretboard));
    bridgeBase.position.set(0, bridgeY, zFront + 0.0035 * S);
    const bridgeTie = makeMesh('uke_bridge_tieblock', makeRoundedBox(bridgeW * 0.56, bridgeH * 0.62, 0.014 * S, 0.0025 * S, 2, 2.5), matFretboard);
    bridgeTie.position.set(0, bridgeY - 0.002 * S, zFront + 0.006 * S);
    const saddleMesh = markNamedPart(makeMesh('uke_bridge_saddle', makeRoundedBox(bridgeW * 0.52, 0.0036 * S, 0.008 * S, 0.0012 * S, 1, 2.5), matPearloid));
    saddleMesh.position.set(0, bridgeY + 0.005 * S, zFront + 0.011 * S);
    ukeGroup.add(bridgeBase, bridgeTie, saddleMesh);

    // 4. Sculpted C-Profile Neck, Heel & Fretboard
    const neckStartY = L.bodyH - 0.014 * S;
    const nutY = L.bodyH + L.neckLen;
    const neckFrontZ = zFront - 0.002 * S;

    // C-profile cross section for lofted neck (flat front at +Z, rounded back toward -Z)
    const makeNeckProfile = (halfW, depth) => [
        [halfW, 0],
        [halfW * 0.92, -depth * 0.45],
        [halfW * 0.56, -depth * 0.88],
        [0, -depth],
        [-halfW * 0.56, -depth * 0.88],
        [-halfW * 0.92, -depth * 0.45],
        [-halfW, 0]
    ];
    const neckGeo = makeLoftSurface(
        [
            [0, neckStartY, neckFrontZ],
            [0, L.bodyH + L.neckLen * 0.45, neckFrontZ],
            [0, nutY + 0.008 * S, neckFrontZ]
        ],
        [
            { t: 0, profile: makeNeckProfile(L.neckWBase * 0.5, L.neckThick * 1.15) },
            { t: 0.5, profile: makeNeckProfile((L.neckWBase + L.neckWNut) * 0.25, L.neckThick) },
            { t: 1, profile: makeNeckProfile(L.neckWNut * 0.5, L.neckThick * 0.92) }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const neckMesh = markNamedPart(makeMesh('uke_neck_shaft', neckGeo, matSideWood));
    ukeGroup.add(neckMesh);

    // Sculpted neck heel & heel cap (Back 3/4 craftsmanship)
    const heelBlock = markNamedPart(makeMesh('uke_neck_heel', makeRoundedBox(L.neckWBase * 0.86, 0.036 * S, L.bodyD * 0.62, 0.010 * S, 2, 2.3), matSideWood));
    heelBlock.position.set(0, L.bodyH - 0.006 * S, neckFrontZ - L.bodyD * 0.34);
    const heelCap = makeMesh('uke_neck_heel_cap', makeRoundedBox(L.neckWBase * 0.68, 0.016 * S, 0.006 * S, 0.003 * S, 1, 2.5), matBinding);
    heelCap.position.set(0, L.bodyH - 0.014 * S, neckFrontZ - L.bodyD * 0.66);
    const heelStrapBtn = makeMesh('uke_strap_button_heel', strapBtnGeo, matHardware);
    heelStrapBtn.rotation.z = -Math.PI * 0.5;
    heelStrapBtn.position.set(L.neckWBase * 0.40, L.bodyH - 0.008 * S, neckFrontZ - L.bodyD * 0.34);
    ukeGroup.add(heelBlock, heelCap, heelStrapBtn);
    strapBtnGeo.dispose();

    // Fretboard extending down to soundhole edge
    const fbBotY = holeY + L.rHole * 1.24;
    const fbLen = nutY - fbBotY;
    const fbGeo = makeRoundedBox(L.neckWBase * 1.04, fbLen, L.fretboardThick, 0.0018 * S, {
        segments: 1,
        smoothness: 2.5,
        taper: L.neckWNut / L.neckWBase,
        taperAnchor: 'bottom'
    });
    const fbMesh = markNamedPart(makeMesh('uke_fretboard', fbGeo, matFretboard));
    fbMesh.position.set(0, fbBotY + fbLen * 0.5, zFront + L.fretboardThick * 0.36);
    ukeGroup.add(fbMesh);

    const fbSurfaceZ = zFront + L.fretboardThick * 0.86;

    // Bone nut
    const nutMesh = markNamedPart(makeMesh('uke_bone_nut', makeRoundedBox(L.neckWNut * 1.04, 0.0055 * S, 0.0065 * S, 0.0015 * S, 1, 2.5), matPearloid));
    nutMesh.position.set(0, nutY + 0.002 * S, fbSurfaceZ + 0.0022 * S);
    ukeGroup.add(nutMesh);

    // 14 Metallic Fret Wires (12-TET logarithmic spacing) & Pearl Inlay Dots
    const scaleLen = nutY - (bridgeY + 0.005 * S);
    const inlayFrets = new Set([5, 7, 10, 12]);
    const fretDotGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.002 * S, 8);
    let prevFretY = nutY;
    for (let f = 1; f <= 14; f++) {
        const distFromNut = scaleLen * (1 - Math.pow(2, -f / 12));
        const fy = nutY - distFromNut;
        if (fy < fbBotY + 0.005 * S) break;
        const frac = (fy - fbBotY) / fbLen;
        const fw = (L.neckWBase + (L.neckWNut - L.neckWBase) * frac) * 0.98;
        const fretWire = makeMesh(`uke_fret_${f}`, makeRoundedBox(fw, 0.0018 * S, 0.0026 * S, 0.0006 * S, 1, 2.4), matFretWire);
        fretWire.position.set(0, fy, fbSurfaceZ + 0.001 * S);
        ukeGroup.add(fretWire);

        if (inlayFrets.has(f)) {
            const midY = (fy + prevFretY) * 0.5;
            if (f === 12) {
                for (const sx of [-1, 1]) {
                    const dot = makeMesh(`uke_inlay_12_${sx > 0 ? 'l' : 'r'}`, fretDotGeo, matPearloid);
                    dot.rotation.x = Math.PI * 0.5;
                    dot.position.set(sx * 0.0075 * S, midY, fbSurfaceZ + 0.0008 * S);
                    ukeGroup.add(dot);
                }
            } else {
                const dot = makeMesh(`uke_inlay_${f}`, fretDotGeo, matPearloid);
                dot.rotation.x = Math.PI * 0.5;
                dot.position.set(0, midY, fbSurfaceZ + 0.0008 * S);
                ukeGroup.add(dot);
            }
        }
        prevFretY = fy;
    }
    fretDotGeo.dispose();

    // 5. Angled Crown Headstock & 4 Geared Tuning Machines
    const headstockGroup = makeGroup('uke_headstock_group');
    headstockGroup.position.set(0, nutY + 0.002 * S, neckFrontZ - L.headThick * 0.35);
    headstockGroup.rotation.x = -0.20;
    ukeGroup.add(headstockGroup);

    const hwBot = L.neckWNut * 0.52;
    const hwTop = L.headW * 0.5;
    const headPts = [
        [hwBot, 0],
        [hwTop * 0.94, L.headLen * 0.24],
        [hwTop, L.headLen * 0.78],
        [hwTop * 0.74, L.headLen * 0.96],
        [hwTop * 0.28, L.headLen * 0.90],
        [0, L.headLen],
        [-hwTop * 0.28, L.headLen * 0.90],
        [-hwTop * 0.74, L.headLen * 0.96],
        [-hwTop, L.headLen * 0.78],
        [-hwTop * 0.94, L.headLen * 0.24],
        [-hwBot, 0]
    ];
    const headGeo = makeBeveledExtrude(headPts, L.headThick, 0.0025 * S, {
        axis: 'z',
        bevelDepth: 0.0025 * S,
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.12
    });
    const headMesh = markNamedPart(makeMesh('uke_headstock', headGeo, matBodyWood));
    headstockGroup.add(headMesh);

    mountSurfaceDecal('uke_headstock_logo', headMesh, headstockLogoDecal, [L.headW * 0.68, L.headLen * 0.22], {
        face: '+z',
        surfaceOffset: 0.003 * S,
        offsetUV: [0, L.headLen * 0.28],
        parent: headstockGroup
    });

    // 4 Geared Tuning Machines (Front bushings + capstans, Rear gear housings + pearloid paddles)
    const postGeo = makeLatheProfile([
        [0, 0], [0.0046 * S, 0], [0.0046 * S, 0.003 * S],
        [0.0026 * S, 0.003 * S], [0.0026 * S, 0.013 * S], [0.0034 * S, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const pegBtnGeo = makeRoundedBox(0.016 * S, 0.011 * S, 0.0055 * S, 0.0035 * S, 2, 2.2);
    const gearBackGeo = makeRoundedBox(0.013 * S, 0.015 * S, 0.007 * S, 0.002 * S, 1, 2.5);

    const tunerCoords = [
        { name: 'g', sx: 1, y: L.headLen * 0.34, strIdx: 0 },
        { name: 'c', sx: 1, y: L.headLen * 0.68, strIdx: 1 },
        { name: 'e', sx: -1, y: L.headLen * 0.68, strIdx: 2 },
        { name: 'a', sx: -1, y: L.headLen * 0.34, strIdx: 3 }
    ];
    const postAnchorsInUke = [];

    for (const tc of tunerCoords) {
        const px = tc.sx * (L.headW * 0.28);
        const py = tc.y;
        const post = markNamedPart(makeMesh(`uke_tuner_post_${tc.name}`, postGeo, matHardware));
        post.rotation.x = Math.PI * 0.5;
        post.position.set(px, py, L.headThick * 0.5 + 0.001 * S);
        headstockGroup.add(post);

        const gearPlate = makeMesh(`uke_tuner_gear_${tc.name}`, gearBackGeo, matHardware);
        gearPlate.position.set(px, py, -(L.headThick * 0.5 + 0.004 * S));
        headstockGroup.add(gearPlate);

        const shaftEndX = tc.sx * (L.headW * 0.5 + 0.016 * S);
        makeStrutBetween(`uke_tuner_shaft_${tc.name}`, [px, py, -(L.headThick * 0.5 + 0.004 * S)], [shaftEndX, py, -(L.headThick * 0.5 + 0.004 * S)], 0.0022 * S, matHardware, { parent: headstockGroup, embed: 0.002 * S });

        const pegBtn = markNamedPart(makeMesh(`uke_tuner_peg_${tc.name}`, pegBtnGeo, matPearloid));
        pegBtn.position.set(tc.sx * (L.headW * 0.5 + 0.020 * S), py, -(L.headThick * 0.5 + 0.004 * S));
        pegBtn.rotation.x = (rand() - 0.5) * 0.35;
        headstockGroup.add(pegBtn);

        // Compute capstan world-in-ukeGroup position for string routing
        const localTip = new THREE.Vector3(px, py, L.headThick * 0.5 + 0.011 * S);
        localTip.applyAxisAngle(new THREE.Vector3(1, 0, 0), headstockGroup.rotation.x);
        localTip.add(headstockGroup.position);
        postAnchorsInUke[tc.strIdx] = [localTip.x, localTip.y, localTip.z];
    }
    postGeo.dispose();
    pegBtnGeo.dispose();
    gearBackGeo.dispose();

    // 6. Four Nylon Strings (G-C-E-A) from Bridge -> Nut -> Tuning Posts
    const strSpreadBridge = 0.036 * S;
    const strSpreadNut = 0.025 * S;
    const strRadii = [0.0014 * S, 0.0017 * S, 0.0015 * S, 0.0013 * S];
    for (let i = 0; i < 4; i++) {
        const u = i / 3 - 0.5;
        const bx = -u * strSpreadBridge;
        const nx = -u * strSpreadNut;
        const pBridge = [bx, bridgeY + 0.005 * S, zFront + 0.0145 * S];
        const pNut = [nx, nutY + 0.002 * S, fbSurfaceZ + 0.0052 * S];
        const pPost = postAnchorsInUke[i];
        makeStrutBetween(`uke_string_main_${i + 1}`, pBridge, pNut, strRadii[i], matStrings, { parent: ukeGroup, embed: 0.001 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`uke_string_head_${i + 1}`, pNut, pPost, strRadii[i] * 0.95, matStrings, { parent: ukeGroup, embed: 0.001 * S, radialSeg: 6, shadow: false });
    }

    // 7. Optional Tortoiseshell Pickguard & Clip-On Digital OLED Tuner + Preamp LED
    if (hasClipTuner) {
        const pgPts = [
            [0, 0.032 * S],
            [0.016 * S, 0.020 * S],
            [0.024 * S, -0.005 * S],
            [0.014 * S, -0.034 * S],
            [-0.006 * S, -0.042 * S],
            [-0.014 * S, -0.018 * S],
            [-0.008 * S, 0.012 * S]
        ];
        const pgGeo = makeBeveledExtrude(pgPts, 0.0022 * S, 0.0008 * S, { axis: 'z', bevelDepth: 0.0008 * S, bevelSegments: 1 });
        const pgMesh = markNamedPart(makeMesh('uke_pickguard', pgGeo, matPickguard));
        pgMesh.position.set(-0.046 * S, holeY - 0.038 * S, zFront + 0.0018 * S);
        ukeGroup.add(pgMesh);

        // Clip-on digital tuner clamped to top-left headstock crown
        const tunerClamp = markNamedPart(makeMesh('uke_tuner_clamp', makeRoundedBox(0.018 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.5), matRubber));
        tunerClamp.position.set(L.headW * 0.44, L.headLen * 0.88, 0);
        headstockGroup.add(tunerClamp);

        makeStrutBetween('uke_tuner_arm', [L.headW * 0.46, L.headLen * 0.90, 0.006 * S], [L.headW * 0.56, L.headLen * 1.04, 0.016 * S], 0.0038 * S, matRubber, { parent: headstockGroup, embed: 0.004 * S });

        const tunerBody = markNamedPart(makeMesh('uke_tuner_housing', makeRecessedPanel(0.038 * S, 0.026 * S, 0.011 * S, 0.0035 * S, 0.0025 * S, 0.002 * S), matRubber));
        tunerBody.position.set(L.headW * 0.58, L.headLen * 1.08, 0.018 * S);
        tunerBody.rotation.set(0.18, -0.14, 0);
        headstockGroup.add(tunerBody);

        mountSurfaceDecal('uke_tuner_screen', tunerBody, tunerScreenDecal, [0.029 * S, 0.018 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.0025 * S,
            surfaceOffset: 0.002 * S,
            parent: tunerBody
        });

        // Subtle acoustic pickup preamp LED dot on upper bout side
        const preampBezel = makeMesh('uke_preamp_bezel', makeRoundedBox(0.012 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5), matRubber);
        preampBezel.position.set(L.upperW * 0.48, L.bodyH * 0.78, 0);
        const preampLed = makeMesh('uke_preamp_led', new THREE.SphereGeometry(0.0032 * S, 8, 6), matLed, false);
        preampLed.position.set(L.upperW * 0.51, L.bodyH * 0.81, 0.003 * S);
        ukeGroup.add(preampBezel, preampLed);
    }

    // 8. Optional Ergonomic A-Frame Display Stand
    if (hasStand) {
        const standGroup = makeGroup('uke_display_stand');
        animGroup.add(standGroup);

        const footGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 10);
        const hingeY = L.standH;
        const hingeZ = -0.056 * S;
        const frontFootZ = 0.022 * S;
        const rearFootZ = -L.standD + 0.032 * S;

        // Brass crown hinge hub at top of A-frame
        const crownHub = markNamedPart(makeMesh('stand_crown_hinge', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.030 * S, 0.032 * S, 0.007 * S, 2, 2.4)), matHardware));
        crownHub.position.set(0, hingeY, hingeZ);
        standGroup.add(crownHub);

        // Front A-frame legs + rubber feet + padded lower cradle arms
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const topX = sgn * 0.022 * S;
            const botX = sgn * (L.standW * 0.48);

            makeStrutBetween(`stand_front_leg_${tag}`, [botX, 0.014 * S, frontFootZ], [topX, hingeY, hingeZ], [0.011 * S, 0.009 * S], matStandWood, { parent: standGroup, embed: 0.010 * S, radialSeg: 8 });

            const footF = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
            footF.position.set(botX, 0, frontFootZ);
            standGroup.add(footF);

            // Lower padded cradle arm supporting the ukulele's lower bout (embedded cleanly into bout)
            const armBaseX = sgn * (L.standW * 0.34);
            const armBaseY = L.standLiftY + 0.018 * S;
            const armBaseZ = frontFootZ - 0.010 * S;
            const armTipZ = frontFootZ + 0.088 * S;

            makeStrutBetween(`stand_cradle_arm_${tag}`, [armBaseX, armBaseY, armBaseZ], [armBaseX, armBaseY + 0.008 * S, armTipZ], 0.010 * S, matRubber, { parent: standGroup, embed: 0.008 * S, radialSeg: 8 });

            const cradleStop = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.020 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.3), matRubber);
            cradleStop.position.set(armBaseX, armBaseY + 0.018 * S, armTipZ);
            standGroup.add(cradleStop);
        }

        // Front horizontal wooden spreader bar
        makeStrutBetween('stand_front_crossbar', [-L.standW * 0.35, L.standLiftY + 0.018 * S, frontFootZ - 0.010 * S], [L.standW * 0.35, L.standLiftY + 0.018 * S, frontFootZ - 0.010 * S], 0.009 * S, matStandWood, { parent: standGroup, embed: 0.010 * S, radialSeg: 8 });

        // Rear support A-legs + brass folding stay + rear feet (Back 3/4 craft)
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const topX = sgn * 0.018 * S;
            const botX = sgn * (L.standW * 0.38);

            makeStrutBetween(`stand_rear_leg_${tag}`, [botX, 0.014 * S, rearFootZ], [topX, hingeY, hingeZ], [0.010 * S, 0.008 * S], matStandWood, { parent: standGroup, embed: 0.010 * S, radialSeg: 8 });
            makeStrutBetween(`stand_folding_stay_${tag}`, [sgn * (L.standW * 0.30), 0.125 * S, frontFootZ - 0.022 * S], [sgn * (L.standW * 0.25), 0.125 * S, rearFootZ + 0.056 * S], 0.005 * S, matHardware, { parent: standGroup, embed: 0.008 * S, radialSeg: 6 });

            const footR = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
            footR.position.set(botX, 0, rearFootZ);
            standGroup.add(footR);
        }

        // Padded upper backrest cushion contacting rear of soundbox cleanly
        const backRestPad = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.082 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.3), matRubber));
        backRestPad.position.set(0, L.standH * 0.84, hingeZ + 0.014 * S);
        backRestPad.rotation.x = L.standTiltX;
        standGroup.add(backRestPad);

        footGeo.dispose();
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', ukeGroup, [0, L.bodyH + L.neckLen * 0.45, 0], [0, 0, 0], {
        provides: 'prop_small',
        accepts: ['vfx_status']
    });
    addSocket('headstock_mount', headstockGroup, [0, L.headLen * 0.86, 0], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_ukulele_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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