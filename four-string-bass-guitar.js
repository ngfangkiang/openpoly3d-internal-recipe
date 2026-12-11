// Asset: four_string_bass_guitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Offset double-cutaway 4-string electric bass guitar with selectable JJ/P/PJ pickups,
// 4-in-line clover tuners, rear hardware plates, and removable padded A-frame stage stand.

export const meta = {
    id: 'four_string_bass_guitar',
    name: 'Four-String Bass Guitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'showcase_display'],
    sceneTags: ['bass', 'guitar', 'music', 'instrument', 'stage', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_amber', options: ['sunburst_amber', 'midnight_stage', 'candy_apple', 'mint_surf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        pickupConfig: { type: 'select', group: 'structure', default: 'jj_dual', options: ['jj_dual', 'p_split', 'pj_hybrid'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Sunburst JJ',
            values: { colorway: 'sunburst_amber', accentColor: '', bodyWidth: 1.0, pickupConfig: 'jj_dual', hasStageStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Surf Mint P-Bass Solo',
            values: { colorway: 'mint_surf', accentColor: '', bodyWidth: 0.88, pickupConfig: 'p_split', hasStageStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Candy Apple PJ Stage',
            values: { colorway: 'candy_apple', accentColor: '', bodyWidth: 1.15, pickupConfig: 'pj_hybrid', hasStageStand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Stage Active',
            values: { colorway: 'midnight_stage', accentColor: '#00E5FF', bodyWidth: 1.05, pickupConfig: 'pj_hybrid', hasStageStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Classic Split-P',
            values: { colorway: 'candy_apple', accentColor: '#FF9E2C', bodyWidth: 0.95, pickupConfig: 'p_split', hasStageStand: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stage_bass_amplifier', 'studio_microphone_stand', 'electric_drum_kit', 'stage_monitor_wedge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_amber', 'midnight_stage', 'candy_apple', 'mint_surf'], 'sunburst_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.15, 1.0);
    const pickupConfig = pick(options.pickupConfig, ['jj_dual', 'p_split', 'pj_hybrid'], 'jj_dual');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, pickupConfig, hasStageStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_amber: {
            body: '#B55A24', pickguard: '#4E2216', neck: '#DFC08E', fretboard: '#4A2E1E',
            hardware: '#CBD5E1', matte: '#22262E', stand: '#2B303A', rubber: '#1C1F24',
            inlay: '#FFF6E5', glow: '#FF9E2C', decalInk: '#FFF6E5', decalBg: '#3A1F12'
        },
        midnight_stage: {
            body: '#1F2538', pickguard: '#282E3B', neck: '#C8A878', fretboard: '#2A2226',
            hardware: '#D4A24C', matte: '#191C22', stand: '#242830', rubber: '#181A1F',
            inlay: '#E6F7FF', glow: '#00E5FF', decalInk: '#D4A24C', decalBg: '#171B26'
        },
        candy_apple: {
            body: '#C93B4B', pickguard: '#F4EFE4', neck: '#DFBF8C', fretboard: '#523424',
            hardware: '#D2DCE6', matte: '#22262E', stand: '#2C323B', rubber: '#1B1E23',
            inlay: '#FFFDF7', glow: '#FF9E2C', decalInk: '#2B1F1A', decalBg: '#DFBF8C'
        },
        mint_surf: {
            body: '#6EC5B8', pickguard: '#F7F2E7', neck: '#E4C89A', fretboard: '#5C3D2A',
            hardware: '#CFD9E3', matte: '#262B33', stand: '#303640', rubber: '#1D2026',
            inlay: '#FFFFFF', glow: '#00E5FF', decalInk: '#243038', decalBg: '#E4C89A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bw: bodyWidth,
        bodyH: 0.50 * S,
        bodyD: 0.052 * S,
        bodyFrontZ: 0.026 * S,
        bodyBackZ: -0.026 * S,
        neckStartY: 0.39 * S,
        nutY: 0.98 * S,
        headTopY: 1.18 * S,
        neckHeelW: 0.064 * S,
        neckNutW: 0.042 * S,
        neckD: 0.024 * S,
        fretboardD: 0.007 * S,
        bridgeY: 0.115 * S,
        standLiftY: hasStageStand ? 0.098 * S : 0,
        standTiltX: hasStageStand ? -0.145 : 0,
        rTube: 0.011 * S,
        rPad: 0.017 * S
    });

    const matBody = makeMat('mat_bass_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.06,
        clearcoat: 0.72, clearcoatRoughness: 0.14, hdrClearcoat: 0.85,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matPickguard = makeMat('mat_bass_pickguard', 'secondary_trim', {
        color: pal.pickguard, roughness: 0.42, metalness: 0.04
    });
    const matNeck = makeMat('mat_bass_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.66, metalness: 0.02
    });
    const matFretboard = makeMat('mat_bass_fretboard', 'wood_natural', {
        color: pal.fretboard, roughness: 0.74, metalness: 0.02
    });
    const matHardware = makeMat('mat_bass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matKnobs = makeMat('mat_bass_knobs', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matStrings = makeMat('mat_bass_strings', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMatte = makeMat('mat_bass_matte', 'secondary_trim', {
        color: pal.matte, roughness: 0.78, metalness: 0.06
    });
    const matNut = makeMat('mat_bass_nut', 'secondary_trim', {
        color: '#F5EFE0', roughness: 0.46, metalness: 0.02
    });
    const matStand = makeMat('mat_stand_frame', 'metal_hardware', {
        color: pal.stand, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bass_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matInlay = makeMat('mat_bass_inlay', 'emissive_core', {
        color: pal.inlay, roughness: 0.24, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalHeadstock = makeCanvasDecal('decal_bass_headstock', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'italic bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OpenPoly', w * 0.5, h * 0.42, w * 0.86);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CUSTOM BASS IV', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.12 });

    const decalPlaque = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STAGE BASS IV', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bass_body) matByName.mat_bass_body.color.set(p.body);
        if (matByName.mat_bass_pickguard) matByName.mat_bass_pickguard.color.set(p.pickguard);
        if (matByName.mat_bass_neck) matByName.mat_bass_neck.color.set(p.neck);
        if (matByName.mat_bass_fretboard) matByName.mat_bass_fretboard.color.set(p.fretboard);
        if (matByName.mat_bass_hardware) matByName.mat_bass_hardware.color.set(p.hardware);
        if (matByName.mat_bass_knobs) matByName.mat_bass_knobs.color.set(p.hardware);
        if (matByName.mat_bass_matte) matByName.mat_bass_matte.color.set(p.matte);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.stand);
        if (matByName.mat_bass_glow) {
            matByName.mat_bass_glow.color.set(g);
            setDayEmissive(matByName.mat_bass_glow, g, 0.18);
            setNightEmissive(matByName.mat_bass_glow, g, 1.45);
        }
        if (matByName.mat_bass_inlay) {
            matByName.mat_bass_inlay.color.set(p.inlay);
            setDayEmissive(matByName.mat_bass_inlay, '#000000', 0.0);
            setNightEmissive(matByName.mat_bass_inlay, g, 0.85);
        }
    });

    const guitarGroup = markNamedPart(makeGroup('bass_guitar_assembly'));
    guitarGroup.position.set(0, L.standLiftY, hasStageStand ? 0.032 * S : 0);
    guitarGroup.rotation.set(L.standTiltX, 0, 0);
    animGroup.add(guitarGroup);

    // 1. Offset Double-Cutaway Bass Body
    const wx = L.bw * S;
    const bodyPts = [
        [0.000 * wx, 0.000 * S],
        [0.098 * wx, 0.008 * S],
        [0.162 * wx, 0.056 * S],
        [0.178 * wx, 0.132 * S],
        [0.160 * wx, 0.210 * S],
        [0.118 * wx, 0.285 * S],
        [0.146 * wx, 0.355 * S],
        [0.138 * wx, 0.425 * S],
        [0.106 * wx, 0.440 * S],
        [0.080 * wx, 0.395 * S],
        [0.044 * wx, 0.415 * S],
        [0.032 * wx, 0.430 * S],
        [-0.032 * wx, 0.430 * S],
        [-0.052 * wx, 0.405 * S],
        [-0.086 * wx, 0.422 * S],
        [-0.112 * wx, 0.495 * S],
        [-0.144 * wx, 0.492 * S],
        [-0.162 * wx, 0.428 * S],
        [-0.142 * wx, 0.342 * S],
        [-0.124 * wx, 0.270 * S],
        [-0.168 * wx, 0.190 * S],
        [-0.180 * wx, 0.108 * S],
        [-0.145 * wx, 0.038 * S],
        [-0.085 * wx, 0.004 * S]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD - 0.014 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    }), 0.10);
    const bodyMesh = markNamedPart(makeMesh('bass_body', bodyGeo, matBody));
    guitarGroup.add(bodyMesh);

    // 2. Sculpted Pickguard + Mounting Screws
    const pgPts = [
        [0.030 * wx, 0.195 * S],
        [0.088 * wx, 0.220 * S],
        [0.108 * wx, 0.305 * S],
        [0.122 * wx, 0.382 * S],
        [0.102 * wx, 0.416 * S],
        [0.068 * wx, 0.376 * S],
        [0.035 * wx, 0.402 * S],
        [-0.035 * wx, 0.402 * S],
        [-0.068 * wx, 0.382 * S],
        [-0.108 * wx, 0.464 * S],
        [-0.132 * wx, 0.456 * S],
        [-0.138 * wx, 0.375 * S],
        [-0.110 * wx, 0.280 * S],
        [-0.122 * wx, 0.205 * S],
        [-0.060 * wx, 0.188 * S]
    ];
    const pgGeo = makeBeveledExtrude(pgPts, 0.004 * S, 0.0012 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    });
    const pgMesh = markNamedPart(makeMesh('bass_pickguard', pgGeo, matPickguard));
    pgMesh.position.set(0, 0, L.bodyFrontZ + 0.0018 * S);
    guitarGroup.add(pgMesh);

    const screwGeo = makeLatheProfile([[0, 0], [0.0032 * S, 0], [0.0032 * S, 0.0020 * S], [0, 0.0028 * S]], lodSeg(8, 6));
    screwGeo.rotateX(Math.PI * 0.5);
    const pgScrewCoords = [
        [-0.118 * wx, 0.450 * S], [-0.126 * wx, 0.365 * S], [-0.108 * wx, 0.215 * S],
        [0.072 * wx, 0.228 * S], [0.108 * wx, 0.376 * S], [-0.048 * wx, 0.198 * S]
    ];
    pgScrewCoords.forEach(([sx, sy], i) => {
        const sc = makeMesh(`pickguard_screw_${i + 1}`, screwGeo, matHardware, false);
        sc.position.set(sx, sy, L.bodyFrontZ + 0.0042 * S);
        guitarGroup.add(sc);
    });

    // 3. Chrome Control Plate, 3 Knurled Knobs, 1/4" Output Jack & Preamp LED
    const ctrlPts = [
        [0.044 * wx, 0.072 * S],
        [0.104 * wx, 0.095 * S],
        [0.132 * wx, 0.168 * S],
        [0.116 * wx, 0.222 * S],
        [0.076 * wx, 0.214 * S],
        [0.052 * wx, 0.145 * S]
    ];
    const ctrlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ctrlPts, 0.0045 * S, 0.0015 * S, {
        axis: 'z', cornerRadius: 0.009 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    }), 0.14);
    const ctrlPlate = markNamedPart(makeMesh('bass_control_plate', ctrlGeo, matHardware));
    ctrlPlate.position.set(0, 0, L.bodyFrontZ + 0.0022 * S);
    guitarGroup.add(ctrlPlate);

    const rKnob = 0.0115 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [rKnob, 0], [rKnob, 0.014 * S], [rKnob * 0.84, 0.017 * S], [0, 0.017 * S]
    ], lodSeg(12, 8));
    knobGeo.rotateX(Math.PI * 0.5);
    const knobPos = [
        [0.098 * wx, 0.192 * S],
        [0.088 * wx, 0.152 * S],
        [0.076 * wx, 0.114 * S]
    ];
    knobPos.forEach(([kx, ky], i) => {
        const kMesh = markNamedPart(makeMesh(`bass_control_knob_${i + 1}`, knobGeo, matKnobs));
        kMesh.position.set(kx, ky, L.bodyFrontZ + 0.0045 * S);
        guitarGroup.add(kMesh);
    });
    knobGeo.dispose();

    const jackGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.005 * S], [0.0062 * S, 0.006 * S], [0.0062 * S, 0.009 * S], [0, 0.009 * S]
    ], lodSeg(10, 6));
    jackGeo.rotateX(Math.PI * 0.5);
    const jackMesh = makeMesh('bass_output_jack', jackGeo, matHardware);
    jackMesh.position.set(0.068 * wx, 0.088 * S, L.bodyFrontZ + 0.0045 * S);
    const jackHole = makeMesh('bass_output_jack_bore', new THREE.CylinderGeometry(0.0036 * S, 0.0036 * S, 0.004 * S, 8), matMatte, false);
    jackHole.rotation.x = Math.PI * 0.5;
    jackHole.position.set(0.068 * wx, 0.088 * S, L.bodyFrontZ + 0.0128 * S);
    guitarGroup.add(jackMesh, jackHole);
    jackGeo.dispose();

    const ledMesh = makeMesh('bass_preamp_led', new THREE.SphereGeometry(0.0042 * S, 8, 6), matGlow, false);
    ledMesh.position.set(0.112 * wx, 0.168 * S, L.bodyFrontZ + 0.006 * S);
    guitarGroup.add(ledMesh);

    // 4. Heavy-Mass 4-Saddle Bass Bridge
    const bridgeW = 0.086 * S;
    const bridgeH = 0.044 * S;
    const bridgeBase = markNamedPart(makeMesh('bass_bridge_plate', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, bridgeH, 0.008 * S, 0.0025 * S, 2, 2.5)), matHardware));
    bridgeBase.position.set(0, L.bridgeY, L.bodyFrontZ + 0.003 * S);
    const bridgeFlange = makeMesh('bass_bridge_flange', makeRoundedBox(bridgeW, 0.010 * S, 0.017 * S, 0.0025 * S, 1, 2.5), matHardware);
    bridgeFlange.position.set(0, L.bridgeY - bridgeH * 0.5 + 0.005 * S, L.bodyFrontZ + 0.009 * S);
    guitarGroup.add(bridgeBase, bridgeFlange);

    const stringXsBridge = [-0.0285 * S, -0.0095 * S, 0.0095 * S, 0.0285 * S];
    const stringXsNut = [-0.0144 * S, -0.0048 * S, 0.0048 * S, 0.0144 * S];
    const saddleGeo = makeLatheProfile([
        [0, -0.0078 * S], [0.0058 * S, -0.0078 * S], [0.0058 * S, 0.0078 * S], [0, 0.0078 * S]
    ], lodSeg(10, 6));
    saddleGeo.rotateZ(Math.PI * 0.5);
    stringXsBridge.forEach((sx, i) => {
        const sadY = L.bridgeY + (0.002 - i * 0.0014) * S;
        const sad = makeMesh(`bass_bridge_saddle_${i + 1}`, saddleGeo, matHardware);
        sad.position.set(sx, sadY, L.bodyFrontZ + 0.0115 * S);
        makeStrutBetween(`bridge_intonation_screw_${i + 1}`,
            [sx, L.bridgeY - bridgeH * 0.5 + 0.002 * S, L.bodyFrontZ + 0.0115 * S],
            [sx, sadY, L.bodyFrontZ + 0.0115 * S],
            0.0016 * S, matHardware, { parent: guitarGroup, radialSeg: 6, embed: 0.002 * S });
        guitarGroup.add(sad);
    });
    saddleGeo.dispose();

    // 5. Modular Pickups (JJ Dual / P-Split / PJ Hybrid)
    const poleGeo = makeLatheProfile([[0, 0], [0.0026 * S, 0], [0.0026 * S, 0.0032 * S], [0, 0.0036 * S]], lodSeg(8, 6));
    poleGeo.rotateX(Math.PI * 0.5);

    const addJBarPickup = (tag, py, widthX) => {
        const cover = markNamedPart(makeMesh(`bass_pickup_${tag}`, makeRoundedBox(widthX, 0.021 * S, 0.015 * S, 0.004 * S, 2, 2.5), matMatte));
        cover.position.set(0, py, L.bodyFrontZ + 0.0065 * S);
        guitarGroup.add(cover);
        const t = (py - L.bridgeY) / (L.nutY - L.bridgeY);
        for (let i = 0; i < 4; i++) {
            const sx = stringXsBridge[i] + (stringXsNut[i] - stringXsBridge[i]) * t;
            for (const dx of [-0.0038 * S, 0.0038 * S]) {
                const pole = makeMesh(`pickup_${tag}_pole_${i}_${dx > 0 ? 'r' : 'l'}`, poleGeo, matHardware, false);
                pole.position.set(sx + dx, py, L.bodyFrontZ + 0.0128 * S);
                guitarGroup.add(pole);
            }
        }
    };

    const addPSplitPickup = (tag, yBass, yTreble) => {
        const halfW = 0.044 * S;
        const halfH = 0.025 * S;
        const bassCover = markNamedPart(makeMesh(`bass_pickup_${tag}_ea`, makeRoundedBox(halfW, halfH, 0.015 * S, 0.004 * S, 2, 2.5), matMatte));
        bassCover.position.set(-0.018 * S, yBass, L.bodyFrontZ + 0.0065 * S);
        const trebCover = markNamedPart(makeMesh(`bass_pickup_${tag}_dg`, makeRoundedBox(halfW, halfH, 0.015 * S, 0.004 * S, 2, 2.5), matMatte));
        trebCover.position.set(0.018 * S, yTreble, L.bodyFrontZ + 0.0065 * S);
        guitarGroup.add(bassCover, trebCover);

        for (let i = 0; i < 4; i++) {
            const py = i < 2 ? yBass : yTreble;
            const t = (py - L.bridgeY) / (L.nutY - L.bridgeY);
            const sx = stringXsBridge[i] + (stringXsNut[i] - stringXsBridge[i]) * t;
            for (const dx of [-0.0038 * S, 0.0038 * S]) {
                const pole = makeMesh(`pickup_${tag}_pole_${i}_${dx > 0 ? 'r' : 'l'}`, poleGeo, matHardware, false);
                pole.position.set(sx + dx, py, L.bodyFrontZ + 0.0128 * S);
                guitarGroup.add(pole);
            }
        }
    };

    if (pickupConfig === 'jj_dual') {
        addJBarPickup('bridge_j', 0.205 * S, 0.094 * S);
        addJBarPickup('neck_j', 0.312 * S, 0.090 * S);
    } else if (pickupConfig === 'p_split') {
        addPSplitPickup('split_p', 0.292 * S, 0.260 * S);
    } else {
        addJBarPickup('bridge_j', 0.195 * S, 0.094 * S);
        addPSplitPickup('neck_p', 0.315 * S, 0.285 * S);
    }
    poleGeo.dispose();

    // Thumb Rest & Strap Buttons
    const thumbRest = makeMesh('bass_thumb_rest', makeRoundedBox(0.012 * S, 0.056 * S, 0.011 * S, 0.003 * S, 1, 2.5), matMatte);
    thumbRest.position.set(-0.054 * wx, 0.292 * S, L.bodyFrontZ + 0.007 * S);
    guitarGroup.add(thumbRest);

    const strapBtnGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0042 * S, 0.006 * S], [0.0085 * S, 0.011 * S], [0.0072 * S, 0.013 * S], [0, 0.013 * S]
    ], lodSeg(10, 6));
    const btnBot = makeMesh('bass_strap_button_bot', strapBtnGeo, matHardware);
    btnBot.rotation.z = Math.PI;
    btnBot.position.set(0, 0.003 * S, 0);
    const btnHorn = makeMesh('bass_strap_button_horn', strapBtnGeo, matHardware);
    btnHorn.rotation.z = 0.22;
    btnHorn.position.set(-0.128 * wx, 0.490 * S, 0);
    guitarGroup.add(btnBot, btnHorn);
    strapBtnGeo.dispose();

    // 6. Back-3/4 Polish: 4-Bolt Neck Plate & Rear Electronics Cavity Cover
    const neckPlate = markNamedPart(makeMesh('bass_rear_neck_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.004 * S, 0.003 * S, 1, 2.5)), matHardware));
    neckPlate.position.set(0, 0.402 * S, L.bodyBackZ - 0.0015 * S);
    guitarGroup.add(neckPlate);
    for (const bx of [-0.020 * S, 0.020 * S]) {
        for (const by of [-0.026 * S, 0.026 * S]) {
            const bolt = makeMesh(`rear_neck_bolt_${bx > 0 ? 'r' : 'l'}_${by > 0 ? 't' : 'b'}`, screwGeo, matHardware, false);
            bolt.rotation.y = Math.PI;
            bolt.position.set(bx, 0.402 * S + by, L.bodyBackZ - 0.0032 * S);
            guitarGroup.add(bolt);
        }
    }

    const rearCover = markNamedPart(makeMesh('bass_rear_cavity_cover', makeRoundedBox(0.092 * S, 0.118 * S, 0.004 * S, 0.010 * S, 2, 2.5), matMatte));
    rearCover.position.set(0.078 * wx, 0.145 * S, L.bodyBackZ - 0.0015 * S);
    guitarGroup.add(rearCover);
    screwGeo.dispose();

    // 7. Tapered Maple Neck, Rosewood Fingerboard, Skunk Stripe, Nut, Frets & Inlays
    const neckFrontZ = L.bodyFrontZ + 0.006 * S;
    const neckGeo = makeLoftSurface(
        [[0, L.neckStartY - 0.02 * S, neckFrontZ], [0, L.nutY + 0.01 * S, neckFrontZ]],
        [
            { t: 0, profile: 'd_trim', scaleX: L.neckD, scaleY: L.neckHeelW * 0.5 },
            { t: 1, profile: 'd_trim', scaleX: L.neckD * 0.84, scaleY: L.neckNutW * 0.5 }
        ],
        { tubularSeg: 10, radialSeg: lodSeg(12, 8), normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('bass_neck', neckGeo, matNeck));
    guitarGroup.add(neckMesh);

    const skunkStripe = makeMesh('bass_neck_skunk_stripe', makeRoundedBox(0.0065 * S, L.nutY - L.neckStartY - 0.04 * S, 0.004 * S, 0.0015 * S, 1, 2.5), matFretboard, false);
    skunkStripe.position.set(0, (L.neckStartY + L.nutY) * 0.5, neckFrontZ - L.neckD * 0.88);
    guitarGroup.add(skunkStripe);

    const fbGeo = makeLoftSurface(
        [[0, L.neckStartY - 0.01 * S, neckFrontZ + L.fretboardD * 0.45], [0, L.nutY, neckFrontZ + L.fretboardD * 0.45]],
        [
            { t: 0, profile: 'rect', scaleX: L.fretboardD * 0.55, scaleY: L.neckHeelW * 0.505 },
            { t: 1, profile: 'rect', scaleX: L.fretboardD * 0.55, scaleY: L.neckNutW * 0.505 }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const fbMesh = markNamedPart(makeMesh('bass_fretboard', fbGeo, matFretboard));
    guitarGroup.add(fbMesh);

    const fbSurfaceZ = neckFrontZ + L.fretboardD * 0.96;
    const nutMesh = markNamedPart(makeMesh('bass_nut', makeRoundedBox(L.neckNutW + 0.002 * S, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.5), matNut));
    nutMesh.position.set(0, L.nutY, fbSurfaceZ + 0.0025 * S);
    guitarGroup.add(nutMesh);

    // 16 Logarithmic Frets & Luminous/Pearl Inlay Dots
    const scaleLen = L.nutY - L.bridgeY;
    const fretYs = [L.nutY];
    for (let f = 1; f <= 16; f++) {
        const fy = L.nutY - scaleLen * (1 - Math.pow(2, -f / 12));
        fretYs.push(fy);
        const t = clamp((fy - L.neckStartY) / (L.nutY - L.neckStartY), 0, 1, 0.5);
        const fw = L.neckHeelW + (L.neckNutW - L.neckHeelW) * t;
        const fret = makeMesh(`bass_fret_${f}`, makeRoundedBox(fw * 0.96, 0.0024 * S, 0.0032 * S, 0.0008 * S, 1, 2.4), matHardware, false);
        fret.position.set(0, fy, fbSurfaceZ + 0.0010 * S);
        guitarGroup.add(fret);
    }

    const rDot = 0.0038 * S;
    const dotGeo = new THREE.CylinderGeometry(rDot, rDot, 0.0018 * S, lodSeg(10, 6));
    dotGeo.rotateX(Math.PI * 0.5);
    const inlayFrets = [3, 5, 7, 9, 12, 15];
    for (const f of inlayFrets) {
        const midY = (fretYs[f - 1] + fretYs[f]) * 0.5;
        const xs = f === 12 ? [-0.011 * S, 0.011 * S] : [0];
        xs.forEach((ix, idx) => {
            const dot = makeMesh(`fret_inlay_${f}_${idx}`, dotGeo, matInlay, false);
            dot.position.set(ix, midY, fbSurfaceZ + 0.0006 * S);
            guitarGroup.add(dot);
        });
    }
    dotGeo.dispose();

    // 8. Sculpted 4-in-Line Headstock + Brand Decal + String Tree + 4 Clover Tuners
    const hsZ = neckFrontZ - 0.008 * S;
    const hsPts = [
        [-0.021 * S, L.nutY - 0.006 * S],
        [0.021 * S, L.nutY - 0.006 * S],
        [0.028 * S, L.nutY + 0.028 * S],
        [0.046 * S, L.nutY + 0.088 * S],
        [0.044 * S, L.nutY + 0.148 * S],
        [0.022 * S, L.headTopY],
        [-0.016 * S, L.headTopY - 0.006 * S],
        [-0.036 * S, L.nutY + 0.155 * S],
        [-0.034 * S, L.nutY + 0.045 * S]
    ];
    const hsGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hsPts, 0.015 * S, 0.0028 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    }), 0.08);
    const hsMesh = markNamedPart(makeMesh('bass_headstock', hsGeo, matNeck));
    hsMesh.position.set(0, 0, hsZ);
    guitarGroup.add(hsMesh);

    mountSurfaceDecal('bass_headstock_logo', hsMesh, decalHeadstock, [0.056 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0038, offsetUV: [0.012 * S, 0.016 * S], rollDeg: -72
    });

    const treeGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.003 * S], [0.0022 * S, 0.003 * S], [0.0022 * S, 0.009 * S], [0, 0.009 * S]], lodSeg(10, 6));
    treeGeo.rotateX(Math.PI * 0.5);
    const stringTree = makeMesh('bass_string_tree', treeGeo, matHardware);
    stringTree.position.set(0.011 * S, L.nutY + 0.054 * S, hsZ + 0.0095 * S);
    guitarGroup.add(stringTree);
    treeGeo.dispose();

    const postGeo = makeLatheProfile([
        [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.0048 * S, 0.005 * S],
        [0.0048 * S, 0.018 * S], [0.0064 * S, 0.021 * S], [0, 0.021 * S]
    ], lodSeg(10, 6));
    postGeo.rotateX(Math.PI * 0.5);

    const cloverPts = [
        [0, -0.005 * S], [0.010 * S, -0.008 * S], [0.018 * S, -0.016 * S],
        [0.024 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0.018 * S, 0.016 * S],
        [0.010 * S, 0.008 * S], [0, 0.005 * S]
    ];
    const cloverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cloverPts, 0.004 * S, 0.0012 * S, {
        axis: 'z', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    }), 0.14);

    const tunerPositions = [
        [-0.014 * S, L.nutY + 0.042 * S],
        [-0.013 * S, L.nutY + 0.082 * S],
        [-0.012 * S, L.nutY + 0.122 * S],
        [-0.010 * S, L.nutY + 0.162 * S]
    ];

    tunerPositions.forEach(([tx, ty], i) => {
        const post = markNamedPart(makeMesh(`bass_tuner_post_${i + 1}`, postGeo, matHardware));
        post.position.set(tx, ty, hsZ + 0.009 * S);
        const backPlate = makeMesh(`bass_tuner_backplate_${i + 1}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.006 * S, 0.003 * S, 1, 2.5), matHardware);
        backPlate.position.set(tx - 0.002 * S, ty, hsZ - 0.011 * S);
        const shaft = makeStrutBetween(`bass_tuner_shaft_${i + 1}`,
            [tx - 0.004 * S, ty, hsZ - 0.012 * S],
            [tx - 0.028 * S, ty, hsZ - 0.012 * S],
            0.0032 * S, matHardware, { parent: guitarGroup, radialSeg: 6, embed: 0.003 * S });
        const key = makeMesh(`bass_tuner_key_${i + 1}`, cloverGeo, matHardware);
        key.position.set(tx - 0.026 * S, ty, hsZ - 0.012 * S);
        key.rotation.set((rand() - 0.5) * 0.24, Math.PI, 0);
        guitarGroup.add(post, backPlate, shaft, key);
    });
    postGeo.dispose();
    cloverGeo.dispose();

    // 9. Four Graduated Bass Strings (E, A, D, G)
    const stringRadii = [0.0024 * S, 0.0020 * S, 0.0017 * S, 0.0014 * S];
    const stringNames = ['e', 'a', 'd', 'g'];
    const stringZBridge = L.bodyFrontZ + 0.0168 * S;
    const stringZNut = fbSurfaceZ + 0.0055 * S;
    for (let i = 0; i < 4; i++) {
        const rStr = stringRadii[i];
        const sName = stringNames[i];
        makeStrutBetween(`bass_string_${sName}_main`,
            [stringXsBridge[i], L.bridgeY + (0.002 - i * 0.0014) * S, stringZBridge],
            [stringXsNut[i], L.nutY, stringZNut],
            rStr, matStrings, { parent: guitarGroup, radialSeg: 6, embed: 0.003 * S });
        const [tx, ty] = tunerPositions[i];
        makeStrutBetween(`bass_string_${sName}_head`,
            [stringXsNut[i], L.nutY, stringZNut],
            [tx, ty, hsZ + 0.022 * S],
            rStr * 0.92, matStrings, { parent: guitarGroup, radialSeg: 6, embed: 0.003 * S });
    }

    // 10. Optional Padded Tubular A-Frame Stage Stand
    if (hasStageStand) {
        const standGroup = markNamedPart(makeGroup('stage_guitar_stand'));
        animGroup.add(standGroup);

        const topY = 0.43 * S;
        const footX = 0.195 * S;
        const topX = 0.105 * S;
        const frontZ = 0.055 * S;
        const topZ = -0.055 * S;
        const rearFootZ = -0.27 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            makeStrutBetween(`stand_front_leg_${tag}`,
                [sgn * footX, 0.015 * S, frontZ],
                [sgn * topX, topY, topZ],
                L.rTube, matStand, { parent: standGroup, radialSeg: 8, embed: 0.012 * S });

            const footCap = makeMesh(`stand_front_foot_${tag}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.044 * S, 0.009 * S, 2, 2.5), matRubber);
            footCap.position.set(sgn * footX, 0.013 * S, frontZ + 0.004 * S);
            standGroup.add(footCap);

            // Lower padded cradle arm supporting the bottom of the bass body
            const armX = sgn * 0.145 * S;
            const armY = 0.092 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`,
                [sgn * (footX - 0.016 * S), armY, frontZ - 0.014 * S],
                [armX, armY - 0.006 * S, frontZ + 0.095 * S],
                L.rPad * 0.85, matRubber, { parent: standGroup, radialSeg: 8, embed: 0.010 * S });

            const stopper = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.024 * S, 0.038 * S, 0.022 * S, 0.008 * S, 2, 2.5), matRubber);
            stopper.position.set(armX, armY + 0.012 * S, frontZ + 0.098 * S);
            standGroup.add(stopper);
        }

        // Top yoke crossbar + foam backrest pad
        makeStrutBetween('stand_top_crossbar', [-topX, topY, topZ], [topX, topY, topZ], L.rTube, matStand, { parent: standGroup, radialSeg: 8, embed: 0.012 * S });
        const backPad = markNamedPart(makeMesh('stand_backrest_pad', makeRoundedBox(0.16 * S, 0.042 * S, 0.032 * S, 0.012 * S, 2, 2.4), matRubber));
        backPad.position.set(0, topY, topZ + 0.008 * S);
        standGroup.add(backPad);

        // Rear folding tripod leg + cross brace + rubber foot
        const hingeHub = makeMesh('stand_rear_hinge', makeRoundedBox(0.054 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.5), matStand);
        hingeHub.position.set(0, topY, topZ - 0.014 * S);
        standGroup.add(hingeHub);

        makeStrutBetween('stand_rear_leg', [0, topY, topZ - 0.014 * S], [0, 0.015 * S, rearFootZ], L.rTube, matStand, { parent: standGroup, radialSeg: 8, embed: 0.012 * S });
        const rearFoot = makeMesh('stand_rear_foot', makeRoundedBox(0.044 * S, 0.026 * S, 0.048 * S, 0.009 * S, 2, 2.5), matRubber);
        rearFoot.position.set(0, 0.013 * S, rearFootZ);
        standGroup.add(rearFoot);

        // Lower structural brace + front stage nameplate + night stage marker LED
        makeStrutBetween('stand_lower_brace_l', [-footX * 0.85, 0.055 * S, frontZ - 0.008 * S], [0, 0.055 * S, rearFootZ * 0.82], L.rTube * 0.78, matStand, { parent: standGroup, radialSeg: 6, embed: 0.010 * S });
        makeStrutBetween('stand_lower_brace_r', [footX * 0.85, 0.055 * S, frontZ - 0.008 * S], [0, 0.055 * S, rearFootZ * 0.82], L.rTube * 0.78, matStand, { parent: standGroup, radialSeg: 6, embed: 0.010 * S });
        makeStrutBetween('stand_front_crossbar', [-footX * 0.90, 0.042 * S, frontZ], [footX * 0.90, 0.042 * S, frontZ], L.rTube * 0.85, matStand, { parent: standGroup, radialSeg: 8, embed: 0.012 * S });

        const plaqueHost = markNamedPart(makeMesh('stand_front_plaque', makeRoundedBox(0.145 * S, 0.040 * S, 0.014 * S, 0.004 * S, 2, 2.5), matStand));
        plaqueHost.position.set(0, 0.042 * S, frontZ + 0.012 * S);
        standGroup.add(plaqueHost);
        mountSurfaceDecal('stand_front_plaque_decal', plaqueHost, decalPlaque, [0.132 * S, 0.032 * S], { face: '+z', surfaceOffset: 0.0038 });

        const stageLed = makeMesh('stand_night_marker', makeRoundedBox(0.082 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
        stageLed.position.set(0, 0.022 * S, frontZ + 0.015 * S);
        standGroup.add(stageLed);
    }

    // Sockets & Analytical Colliders
    addSocket('grip', guitarGroup, [0, 0.68 * S, L.bodyFrontZ], [0, 0, 0], { provides: 'tool', accepts: [] });
    if (hasStageStand) {
        addSocket('slot_1', animGroup, [0, 0.026 * S, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(guitarGroup, { name: 'col_bass_guitar', type: 'box', parentNode: guitarGroup, layer: 'prop' });
    if (hasStageStand) {
        addAutoCollider(animGroup, { name: 'col_stage_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}