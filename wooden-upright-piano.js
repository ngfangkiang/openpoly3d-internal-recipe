// Asset: wooden_upright_piano | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'wooden_upright_piano',
    name: 'Wooden Upright Piano',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'openable_fallboard', 'openable_lid', 'seating_bench', 'surface_placement'],
    sceneTags: ['piano', 'upright_piano', 'music', 'instrument', 'wood', 'furniture', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'walnut_parlor', 'ebony_concert'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pianoHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.38, step: 0.06 },
        hasBenchAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Parlor Upright', values: { colorway: 'mahogany_brass', accentColor: '', pianoHeight: 1.24, hasBenchAndLamp: true, openAmount: 0.85, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Compact Spinet', values: { colorway: 'walnut_parlor', accentColor: '', pianoHeight: 1.08, hasBenchAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Concert Upright Open', values: { colorway: 'ebony_concert', accentColor: '', pianoHeight: 1.38, hasBenchAndLamp: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Recital', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', pianoHeight: 1.26, hasBenchAndLamp: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Walnut Upright', values: { colorway: 'walnut_parlor', accentColor: '#00E5FF', pianoHeight: 1.20, hasBenchAndLamp: false, openAmount: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_grand_piano', 'adjustable_piano_bench', 'vintage_brass_metronome', 'orchestra_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_parlor', 'ebony_concert'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pianoHeight = clamp(options.pianoHeight, 1.08, 1.38, 1.24);
    const hasBenchAndLamp = options.hasBenchAndLamp !== undefined ? Boolean(options.hasBenchAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pianoHeight, hasBenchAndLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3222', woodDark: '#4D2015', spruce: '#D9B67E', brass: '#D4A24C', leather: '#4B281E', felt: '#9E232E', glow: '#FF9E2C' },
        walnut_parlor: { wood: '#875734', woodDark: '#5D391F', spruce: '#DFC292', brass: '#C89B4B', leather: '#3B4D43', felt: '#8C2532', glow: '#FFE29A' },
        ebony_concert: { wood: '#262930', woodDark: '#1A1D23', spruce: '#D6B987', brass: '#DFB158', leather: '#2B2F38', felt: '#B02634', glow: '#FFF0B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        caseW: 1.44 * S,
        caseH: pianoHeight * S,
        caseD: 0.34 * S,
        caseBackZ: -0.26 * S,
        caseFrontZ: 0.08 * S,
        caseZ: -0.09 * S,
        plinthH: 0.075 * S,
        lidThick: 0.036 * S,
        keybedBotY: 0.65 * S,
        keybedTopY: 0.715 * S,
        keyTopY: 0.742 * S,
        keyFrontZ: 0.33 * S,
        keybedD: 0.27 * S,
        cheekW: 0.068 * S,
        upperStartY: 0.77 * S,
        benchW: 0.74 * S,
        benchD: 0.34 * S,
        benchH: 0.48 * S,
        benchZ: 0.64 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_piano_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.44, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.28, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_piano_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.54, metalness: 0.03, weathering: 'subtle'
    });
    const matSpruce = makeMat('mat_piano_spruce', 'wood_natural', {
        color: pal.spruce, roughness: 0.78, metalness: 0.02
    });
    const matBrass = makeMat('mat_piano_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_piano_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matIvory = makeMat('mat_piano_ivory', 'primary_surface', {
        color: '#FAF4E6', roughness: 0.22, metalness: 0.04
    });
    const matEbony = makeMat('mat_piano_ebony', 'secondary_trim', {
        color: '#1E2126', roughness: 0.34, metalness: 0.05
    });
    const matFelt = makeMat('mat_piano_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_piano_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_piano_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSheetDecal = makeCanvasDecal('mat_piano_sheet_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EEDB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6D6B8';
        ctx.fillRect(w * 0.488, 0, w * 0.024, h);
        ctx.fillStyle = '#2B241D';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOCTURNE OP. 9', w * 0.25, 42, w * 0.42);
        ctx.fillText('ALLEGRO MODERATO', w * 0.75, 42, w * 0.42);
        ctx.strokeStyle = '#3B3128';
        ctx.lineWidth = 2;
        for (let page = 0; page < 2; page++) {
            const x0 = page === 0 ? 28 : w * 0.54;
            const x1 = page === 0 ? w * 0.46 : w - 28;
            for (let stave = 0; stave < 5; stave++) {
                const sy = 76 + stave * 82;
                for (let ln = 0; ln < 5; ln++) {
                    ctx.beginPath();
                    ctx.moveTo(x0, sy + ln * 9);
                    ctx.lineTo(x1, sy + ln * 9);
                    ctx.stroke();
                }
                for (let n = 0; n < 7; n++) {
                    const nx = x0 + 24 + n * ((x1 - x0 - 42) / 6);
                    const ny = sy + ((n * 3 + stave * 2 + page) % 5) * 8 + 4;
                    ctx.beginPath();
                    ctx.ellipse(nx, ny, 5.5, 4, -0.35, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.moveTo(nx + 4.5, ny);
                    ctx.lineTo(nx + 4.5, ny - 26);
                    ctx.stroke();
                }
            }
        }
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_piano_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1912';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BA63';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2CF7E';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AURELIA & SONS', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piano_wood) matByName.mat_piano_wood.color.set(p.wood);
        if (matByName.mat_piano_wood_dark) matByName.mat_piano_wood_dark.color.set(p.woodDark);
        if (matByName.mat_piano_spruce) matByName.mat_piano_spruce.color.set(p.spruce);
        if (matByName.mat_piano_brass) matByName.mat_piano_brass.color.set(p.brass);
        if (matByName.mat_piano_leather) matByName.mat_piano_leather.color.set(p.leather);
        if (matByName.mat_piano_felt) matByName.mat_piano_felt.color.set(p.felt);
        if (matByName.mat_piano_glow) {
            matByName.mat_piano_glow.color.set(g);
            setDayEmissive(matByName.mat_piano_glow, g, 0.20);
            setNightEmissive(matByName.mat_piano_glow, g, 1.55);
        }
    });

    const pianoGroup = makeGroup('piano_assembly');
    animGroup.add(pianoGroup);

    // 1. Primary Lower Base, Plinth & Pedal Bay
    const plinth = markNamedPart(makeMesh('piano_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.02 * S, L.plinthH, L.caseD + 0.03 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, L.caseZ + 0.01 * S);
    pianoGroup.add(plinth);

    const lowerBodyH = L.keybedBotY - L.plinthH;
    const lowerCore = markNamedPart(makeMesh('piano_lower_core', makeRoundedBox(L.caseW - 0.03 * S, lowerBodyH + 0.02 * S, L.caseD - 0.02 * S, 0.012 * S, 2, L.smooth), matWood));
    lowerCore.position.set(0, L.plinthH + lowerBodyH * 0.5, L.caseZ);
    pianoGroup.add(lowerCore);

    const lowerFrontPanel = markNamedPart(makeMesh('piano_lower_front_panel', makeRecessedPanel(L.caseW - 0.14 * S, lowerBodyH - 0.07 * S, 0.038 * S, 0.045 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    lowerFrontPanel.position.set(0, L.plinthH + lowerBodyH * 0.5 + 0.02 * S, L.caseFrontZ - 0.008 * S);
    pianoGroup.add(lowerFrontPanel);

    const pedalBay = markNamedPart(makeMesh('piano_pedal_bay', makeRecessedPanel(0.32 * S, 0.105 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    pedalBay.position.set(0, L.plinthH + 0.048 * S, L.caseFrontZ + 0.006 * S);
    pianoGroup.add(pedalBay);

    const pedalPlate = makeMesh('piano_pedal_guard', makeRoundedBox(0.28 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    pedalPlate.position.set(0, L.plinthH + 0.005 * S, L.caseFrontZ + 0.020 * S);
    pianoGroup.add(pedalPlate);

    const pedalNames = ['pedal_soft', 'pedal_sostenuto', 'pedal_sustain'];
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.088 * S;
        const pedalGeo = makeTaperedTube([
            [px, L.plinthH + 0.052 * S, L.caseFrontZ - 0.01 * S],
            [px, L.plinthH + 0.036 * S, L.caseFrontZ + 0.055 * S],
            [px, L.plinthH + 0.030 * S, L.caseFrontZ + 0.115 * S]
        ], [0.011 * S, 0.012 * S, 0.015 * S], 8, 8, { profile: 'rect', aspect: 0.45 });
        const pedal = markNamedPart(makeMesh(`piano_${pedalNames[i]}`, pedalGeo, matBrass));
        pianoGroup.add(pedal);
    }

    // 2. Upper Cabinet Body with Recessed Harp Cavity (Revealed when Top Lid Opens)
    const upperH = L.caseH - L.lidThick - L.upperStartY;
    const cavityH = Math.min(0.18 * S, upperH * 0.42);
    const upperSolidH = upperH - cavityH + 0.02 * S;
    const upperSolid = markNamedPart(makeMesh('piano_upper_core', makeRoundedBox(L.caseW - 0.02 * S, upperSolidH, L.caseD, 0.014 * S, 2, L.smooth), matWood));
    upperSolid.position.set(0, L.upperStartY + upperSolidH * 0.5 - 0.01 * S, L.caseZ);
    pianoGroup.add(upperSolid);

    const harpCavity = markNamedPart(makeMesh('piano_harp_cavity', makeRecessedPanel(L.caseW - 0.02 * S, cavityH + 0.02 * S, L.caseD, 0.038 * S, cavityH * 0.85, 0.008 * S, { upAxis: '+y' }), matWood));
    harpCavity.position.set(0, L.caseH - L.lidThick - cavityH * 0.5, L.caseZ);
    pianoGroup.add(harpCavity);

    const harpPlate = makeMesh('piano_harp_plate', makeRoundedBox(L.caseW - 0.13 * S, 0.026 * S, L.caseD - 0.11 * S, 0.006 * S, 1, 2.5), matBrass);
    harpPlate.position.set(0, L.caseH - L.lidThick - cavityH * 0.72, L.caseZ);
    const damperFelt = makeMesh('piano_damper_felt', makeRoundedBox(L.caseW - 0.16 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5), matFelt);
    damperFelt.position.set(0, L.caseH - L.lidThick - cavityH * 0.45, L.caseZ + 0.045 * S);
    pianoGroup.add(harpPlate, damperFelt);

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.032 * S, 6);
    for (let i = 0; i < 12; i++) {
        const px = (-0.55 + i * 0.10) * S;
        const pin = makeMesh(`piano_tuning_pin_${i}`, pinGeo, matIron, false);
        pin.position.set(px, L.caseH - L.lidThick - cavityH * 0.52, L.caseZ - 0.045 * S);
        pianoGroup.add(pin);
    }
    pinGeo.dispose();

    // Upper Front 3-Bay Wainscoting + Cornice Rail
    const upperFrontPanel = markNamedPart(makeMesh('piano_upper_front_panel', makeRecessedPanel(L.caseW - 0.12 * S, upperH - 0.07 * S, 0.036 * S, 0.042 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    upperFrontPanel.position.set(0, L.upperStartY + upperH * 0.5, L.caseFrontZ - 0.004 * S);
    pianoGroup.add(upperFrontPanel);

    for (const sx of [-1, 1]) {
        const stile = makeMesh(`piano_front_stile_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, upperH - 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matWood);
        stile.position.set(sx * L.caseW * 0.18, L.upperStartY + upperH * 0.5, L.caseFrontZ + 0.004 * S);
        pianoGroup.add(stile);
    }

    const cornice = makeMesh('piano_front_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.015 * S, 0.032 * S, L.caseD + 0.025 * S, 0.008 * S, 2, L.smooth)), matWoodDark);
    cornice.position.set(0, L.caseH - L.lidThick - 0.016 * S, L.caseZ + 0.008 * S);
    pianoGroup.add(cornice);

    // 3. Keybed, Sculpted Side Cheeks, Console Legs & Toe Blocks (Zero Floating)
    const keybed = markNamedPart(makeMesh('piano_keybed', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.01 * S, L.keybedTopY - L.keybedBotY, L.keybedD, 0.012 * S, 2, L.smooth)), matWood));
    keybed.position.set(0, (L.keybedBotY + L.keybedTopY) * 0.5, L.caseFrontZ + L.keybedD * 0.5 - 0.02 * S);
    pianoGroup.add(keybed);

    const cheekPts = [
        [0, 0], [L.keybedD - 0.02 * S, 0], [L.keybedD - 0.02 * S, 0.072 * S],
        [L.keybedD * 0.55, 0.088 * S], [0.06 * S, 0.15 * S], [0, 0.16 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, L.cheekW, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S });
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.06 * S], [0.022 * S, 0.18 * S],
        [0.034 * S, 0.34 * S], [0.026 * S, 0.46 * S], [0.038 * S, 0.54 * S], [0.038 * S, 0.60 * S], [0, 0.60 * S]
    ], 12);
    const casterGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.004 * S], [0.022 * S, 0.022 * S], [0.015 * S, 0.038 * S], [0, 0.038 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.caseW * 0.5 - L.cheekW * 0.5);
        const cheek = markNamedPart(makeMesh(`piano_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(cx + L.cheekW * 0.5, L.keybedTopY - 0.012 * S, L.caseFrontZ - 0.015 * S);
        pianoGroup.add(cheek);

        const toeBlock = makeMesh(`piano_toe_block_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH, L.keybedD + 0.02 * S, 0.010 * S, 2, L.smooth)), matWoodDark);
        toeBlock.position.set(sx * (L.caseW * 0.5 - 0.075 * S), L.plinthH * 0.5, L.caseFrontZ + L.keybedD * 0.44);
        pianoGroup.add(toeBlock);

        const leg = markNamedPart(makeMesh(`piano_console_leg_${tag}`, legGeo, matWood));
        leg.position.set(sx * (L.caseW * 0.5 - 0.075 * S), L.plinthH - 0.012 * S, L.keyFrontZ - 0.068 * S);
        pianoGroup.add(leg);

        const collar = makeMesh(`piano_leg_collar_${tag}`, makeRoundedBox(0.082 * S, 0.028 * S, 0.082 * S, 0.006 * S, 1, 2.5), matBrass);
        collar.position.set(sx * (L.caseW * 0.5 - 0.075 * S), L.plinthH + 0.008 * S, L.keyFrontZ - 0.068 * S);
        pianoGroup.add(collar);

        const caster = makeMesh(`piano_caster_${tag}`, casterGeo, matBrass);
        caster.position.set(sx * (L.caseW * 0.5 - 0.075 * S), 0, L.keyFrontZ - 0.068 * S);
        pianoGroup.add(caster);
    }
    cheekGeo.dispose(); legGeo.dispose(); casterGeo.dispose();

    // 4. Playable Keyboard (21 White Keys + 15 Ebony Sharps + Felt Strip)
    const keybedFelt = makeMesh('piano_keybed_felt', makeRoundedBox(L.caseW - L.cheekW * 2 - 0.01 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matFelt);
    keybedFelt.position.set(0, L.keyTopY + 0.002 * S, L.caseFrontZ + 0.018 * S);
    pianoGroup.add(keybedFelt);

    const whiteCount = 21;
    const keySpanW = L.caseW - L.cheekW * 2 - 0.036 * S;
    const whiteStep = keySpanW / whiteCount;
    const whiteW = whiteStep * 0.90;
    const whiteH = L.keyTopY - L.keybedTopY;
    const whiteD = 0.21 * S;
    const whiteKeyGeo = makeRoundedBox(whiteW, whiteH, whiteD, 0.003 * S, 1, 2.4);
    const blackKeyGeo = makeRoundedBox(whiteStep * 0.56, whiteH * 0.68, whiteD * 0.60, 0.003 * S, 1, 2.4);
    const sharpAfter = new Set([0, 1, 3, 4, 5]);

    for (let i = 0; i < whiteCount; i++) {
        const kx = -keySpanW * 0.5 + (i + 0.5) * whiteStep;
        const wKey = makeMesh(`piano_key_w_${i}`, whiteKeyGeo, matIvory, false);
        wKey.position.set(kx, L.keybedTopY + whiteH * 0.5, L.caseFrontZ + 0.025 * S + whiteD * 0.5);
        pianoGroup.add(wKey);

        const deg = i % 7;
        if (sharpAfter.has(deg) && i < whiteCount - 1) {
            const bKey = makeMesh(`piano_key_b_${i}`, blackKeyGeo, matEbony, false);
            bKey.position.set(kx + whiteStep * 0.5, L.keyTopY + whiteH * 0.30, L.caseFrontZ + 0.025 * S + whiteD * 0.30);
            pianoGroup.add(bKey);
        }
    }
    whiteKeyGeo.dispose(); blackKeyGeo.dispose();

    // 5. Music Desk, Sheet Music & Brand Plaque (Decals via mountSurfaceDecal)
    const musicDeskY = L.keyTopY + 0.275 * S;
    const musicLedge = markNamedPart(makeMesh('piano_music_ledge', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, L.smooth)), matWoodDark));
    musicLedge.position.set(0, musicDeskY, L.caseFrontZ + 0.036 * S);
    pianoGroup.add(musicLedge);

    const sheetMesh = markNamedPart(makeMesh('piano_sheet_music', makeRoundedBox(0.46 * S, 0.30 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSpruce));
    sheetMesh.position.set(0, musicDeskY + 0.145 * S, L.caseFrontZ + 0.024 * S);
    sheetMesh.rotation.set(-0.14, (rand() - 0.5) * 0.04, 0);
    pianoGroup.add(sheetMesh);
    mountSurfaceDecal('piano_sheet_decal', sheetMesh, matSheetDecal, [0.43 * S, 0.27 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sx of [-1, 1]) {
        const clip = makeMesh(`piano_page_clip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.048 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
        clip.position.set(sx * 0.14 * S, musicDeskY + 0.022 * S, L.caseFrontZ + 0.056 * S);
        pianoGroup.add(clip);
    }

    const plaqueMesh = markNamedPart(makeMesh('piano_brand_plaque', makeRoundedBox(0.24 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass));
    mountOnBounds(plaqueMesh, upperFrontPanel, '+z', 0.002 * S, [0, -upperH * 0.34, 0], pianoGroup);
    mountSurfaceDecal('piano_plaque_decal', plaqueMesh, matPlaqueDecal, [0.22 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Articulated Fallboard (Keyboard Cover) — Zeroed Pivot + Offset Sink
    const fallboardPivot = markNamedPart(mountPivotAtLocal('fallboard_pivot', pianoGroup, [0, L.keyTopY + 0.036 * S, L.caseFrontZ + 0.012 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-92, 0] }, defaultOpenRatio: openAmount
    }));
    const fallboardOff = makeOffsetGroup(fallboardPivot, 'fallboard_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const fallboardW = L.caseW - L.cheekW * 2 - 0.012 * S;
    const fallboardMain = markNamedPart(makeMesh('piano_fallboard', bakeConvexEdgeHighlight(makeRoundedBox(fallboardW, 0.026 * S, 0.215 * S, 0.009 * S, 2, L.smooth)), matWood));
    fallboardMain.position.set(0, 0, 0.105 * S);
    const fallboardLip = makeMesh('piano_fallboard_lip', bakeConvexEdgeHighlight(makeRoundedBox(fallboardW, 0.052 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matWood);
    fallboardLip.position.set(0, -0.020 * S, 0.210 * S);
    const fallboardLock = makeMesh('piano_fallboard_lock', makeRoundedBox(0.038 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    fallboardLock.position.set(0, -0.020 * S, 0.222 * S);
    fallboardOff.add(fallboardMain, fallboardLip, fallboardLock);

    // 7. Articulated Top Lid — Upper-Rear Rim Pivot (Zeroed) + Offset Sink
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', pianoGroup, [0, L.caseH - L.lidThick * 0.5, L.caseBackZ + 0.016 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-40, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0] });
    const lidMesh = markNamedPart(makeMesh('piano_top_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.03 * S, L.lidThick, L.caseD + 0.035 * S, 0.012 * S, 2, L.smooth)), matWood));
    lidMesh.position.set(0, 0, (L.caseD + 0.01 * S) * 0.5);
    lidOff.add(lidMesh);

    const hingeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.055 * S, 8);
    for (const sx of [-1, 1]) {
        const hPin = makeMesh(`piano_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass, false);
        hPin.rotation.z = Math.PI * 0.5;
        hPin.position.set(sx * (L.caseW * 0.34), L.caseH - L.lidThick * 0.5, L.caseBackZ + 0.012 * S);
        pianoGroup.add(hPin);
    }
    hingeGeo.dispose();

    // 8. Rear Soundboard, Back Posts & Carry Handles (Back-3/4 Polish)
    const rearPanelH = L.caseH - L.plinthH - L.lidThick - 0.06 * S;
    const rearFrame = markNamedPart(makeMesh('piano_rear_soundboard', makeRecessedPanel(L.caseW - 0.10 * S, rearPanelH, 0.038 * S, 0.048 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }), matSpruce));
    rearFrame.rotation.y = Math.PI;
    rearFrame.position.set(0, L.plinthH + rearPanelH * 0.5 + 0.02 * S, L.caseBackZ + 0.006 * S);
    pianoGroup.add(rearFrame);

    for (let i = 0; i < 4; i++) {
        const bx = (-0.48 + i * 0.32) * S;
        const post = makeMesh(`piano_back_post_${i}`, makeRoundedBox(0.056 * S, rearPanelH - 0.04 * S, 0.042 * S, 0.008 * S, 1, 2.5), matWoodDark);
        post.position.set(bx, L.plinthH + rearPanelH * 0.5 + 0.02 * S, L.caseBackZ - 0.006 * S);
        pianoGroup.add(post);
    }
    for (const sx of [-1, 1]) {
        const handle = makeMesh(`piano_rear_handle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.11 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
        handle.position.set(sx * (L.caseW * 0.5 - 0.06 * S), L.caseH * 0.56, L.caseBackZ - 0.012 * S);
        pianoGroup.add(handle);
    }

    // 9. Optional Structure: Matching Tufted Bench + Brass Swan-Neck Music Lamp
    let benchGroup = null;
    if (hasBenchAndLamp) {
        // Brass Music Lamp mounted to fixed upper front cornice (clear of lid_pivot sweep!)
        const lampMountY = L.caseH - L.lidThick - 0.058 * S;
        const lampBase = markNamedPart(makeMesh('piano_lamp_mount', makeRoundedBox(0.11 * S, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.5), matBrass));
        lampBase.position.set(0, lampMountY, L.caseFrontZ + 0.014 * S);
        pianoGroup.add(lampBase);

        const armGeo = makeTaperedTube([
            [0, lampMountY, L.caseFrontZ + 0.018 * S],
            [0, lampMountY + 0.055 * S, L.caseFrontZ + 0.095 * S],
            [0, lampMountY + 0.020 * S, L.caseFrontZ + 0.165 * S]
        ], [0.009 * S, 0.008 * S, 0.008 * S], 10, 8);
        const lampArm = makeMesh('piano_lamp_arm', armGeo, matBrass);
        pianoGroup.add(lampArm);

        const shadeGeo = makeLatheProfile([
            [0, -0.13 * S], [0.028 * S, -0.13 * S], [0.032 * S, -0.11 * S],
            [0.032 * S, 0.11 * S], [0.028 * S, 0.13 * S], [0, 0.13 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('piano_lamp_shade', shadeGeo, matBrass));
        lampShade.rotation.z = Math.PI * 0.5;
        lampShade.position.set(0, lampMountY + 0.010 * S, L.caseFrontZ + 0.175 * S);
        pianoGroup.add(lampShade);
        shadeGeo.dispose();

        const lampBulb = makeMesh('piano_lamp_bulb', makeRoundedBox(0.21 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4), matGlow, false);
        lampBulb.position.set(0, lampMountY - 0.006 * S, L.caseFrontZ + 0.175 * S);
        pianoGroup.add(lampBulb);

        // Matching Tufted Piano Bench with Continuous Apron & Side Stretchers
        benchGroup = makeGroup('piano_bench_assembly');
        animGroup.add(benchGroup);

        const cushionH = 0.068 * S;
        const apronH = 0.072 * S;
        const cushion = markNamedPart(makeMesh('piano_bench_cushion', makeRoundedBox(L.benchW, cushionH, L.benchD, 0.026 * S, 2, 2.2), matLeather));
        cushion.position.set(0, L.benchH - cushionH * 0.5, L.benchZ);
        const apron = markNamedPart(makeMesh('piano_bench_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.03 * S, apronH, L.benchD - 0.03 * S, 0.009 * S, 2, L.smooth)), matWood));
        apron.position.set(0, L.benchH - cushionH - apronH * 0.5 + 0.01 * S, L.benchZ);
        benchGroup.add(cushion, apron);

        const benchLegH = L.benchH - cushionH - apronH + 0.025 * S;
        const bLegGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.019 * S, 0.04 * S],
            [0.028 * S, benchLegH], [0, benchLegH]
        ], 10);
        const bFerGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.021 * S, 0.048 * S], [0, 0.048 * S]], 10);

        const bxOff = L.benchW * 0.5 - 0.065 * S;
        const bzOff = L.benchD * 0.5 - 0.055 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const lx = sx * bxOff;
                const lz = L.benchZ + sz * bzOff;
                const bLeg = makeMesh(`piano_bench_leg_${tag}`, bLegGeo, matWood);
                bLeg.position.set(lx, 0, lz);
                const bFer = makeMesh(`piano_bench_ferrule_${tag}`, bFerGeo, matBrass);
                bFer.position.set(lx, 0, lz);
                benchGroup.add(bLeg, bFer);
            }
            makeStrutBetween(
                `piano_bench_stretcher_${sx > 0 ? 'l' : 'r'}`,
                [sx * bxOff, 0.14 * S, L.benchZ - bzOff],
                [sx * bxOff, 0.14 * S, L.benchZ + bzOff],
                0.012 * S, matWoodDark, { parent: benchGroup, embed: 0.012 * S }
            );
        }
        bLegGeo.dispose(); bFerGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.benchH, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.keyTopY, L.keyFrontZ - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidThick * 0.5, L.caseD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.caseH - L.lidThick - 0.06 * S, L.caseZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pianoGroup, { name: 'col_piano_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (benchGroup) {
        addAutoCollider(benchGroup, { name: 'col_piano_bench', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}