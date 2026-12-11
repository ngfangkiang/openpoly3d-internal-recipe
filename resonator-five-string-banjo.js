// Asset: resonator_five_string_banjo | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted 5-string bluegrass resonator banjo with radial J-hooks, 5th-fret geared peg, maple-ebony bridge, fiddle-cut peghead & stage stand.
export const meta = {
    id: 'resonator_five_string_banjo',
    name: 'Resonator Five-String Banjo',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'decorative_showcase'],
    sceneTags: ['banjo', 'resonator', 'five_string', 'music_stage', 'instrument', 'bluegrass', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_maple', options: ['sunburst_maple', 'mahogany_gold', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bracketCount: { type: 'number', group: 'structure', default: 18, min: 12, max: 24, step: 6 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Bluegrass Hero', values: { colorway: 'sunburst_maple', accentColor: '', bracketCount: 18, hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Parlor Cradle', values: { colorway: 'mahogany_gold', accentColor: '', bracketCount: 12, hasStageStand: false, hasClipTuner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mastertone 24-Hook Stage', values: { colorway: 'mahogany_gold', accentColor: '', bracketCount: 24, hasStageStand: true, hasClipTuner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Encore Stage', values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', bracketCount: 18, hasStageStand: true, hasClipTuner: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Showcase Display Cradle', values: { colorway: 'sunburst_maple', accentColor: '#FF9E2C', bracketCount: 24, hasStageStand: false, hasClipTuner: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_dreadnought_guitar', 'vintage_ribbon_microphone', 'wooden_music_stand', 'tube_stage_amplifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_maple', 'mahogany_gold', 'midnight_ebony'], 'sunburst_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bracketCount = clampInt(options.bracketCount, 12, 24, 18);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bracketCount, hasStageStand, hasClipTuner, nightMode, scale: S });

    inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_maple: {
            resonator: '#B56328', neck: '#8C4920', fretboard: '#2A211C',
            head: '#F5EFE2', hardware: '#D4A24C', pearl: '#FFF6E5',
            stand: '#2A3038', accent: '#36D67B'
        },
        mahogany_gold: {
            resonator: '#6E2E1E', neck: '#5B2518', fretboard: '#241B17',
            head: '#F2EBD9', hardware: '#DFB054', pearl: '#FAF0DC',
            stand: '#282C34', accent: '#FF9E2C'
        },
        midnight_ebony: {
            resonator: '#2B303A', neck: '#232730', fretboard: '#181A20',
            head: '#ECEFF4', hardware: '#C4D0DC', pearl: '#E8F2FA',
            stand: '#1E2229', accent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_maple;
    const ledHex = resolveHex(accentColor, pal.accent);

    const rResonator = 0.172 * S;
    const rFlange = 0.164 * S;
    const rHead = 0.142 * S;
    const potBackD = 0.068 * S;
    const potFrontD = 0.036 * S;
    const neckLen = 0.56 * S;
    const tiltRad = hasStageStand ? -0.15 : -0.08;
    const potCenterY = hasStageStand ? 0.29 * S : 0.215 * S;
    const potCenterZ = hasStageStand ? 0.03 * S : 0.01 * S;

    const L = strictLayout({
        S, rResonator, rFlange, rHead, potBackD, potFrontD,
        neckLen, tiltRad, potCenterY, potCenterZ,
        neckWBot: 0.052 * S, neckWTop: 0.036 * S, neckThick: 0.024 * S,
        fbThick: 0.008 * S, headStockH: 0.165 * S, headStockW: 0.074 * S,
        bridgeY: -0.042 * S, tailY: -rHead - 0.016 * S,
        nutY: rResonator + neckLen - 0.012 * S,
        fifthFretY: rResonator + neckLen * 0.64,
        bracketCount, hasStageStand, hasClipTuner
    });

    const matResonator = makeMat('mat_banjo_resonator', 'wood_natural', {
        color: pal.resonator, roughness: 0.44, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matNeck = makeMat('mat_banjo_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.58, metalness: 0.03
    });
    const matFretboard = makeMat('mat_banjo_fretboard', 'secondary_trim', {
        color: pal.fretboard, roughness: 0.66, metalness: 0.02
    });
    const matHead = makeMat('mat_banjo_head', 'primary_surface', {
        color: pal.head, roughness: 0.78, metalness: 0.01
    });
    const matHardware = makeMat('mat_banjo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_banjo_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPearl = makeMat('mat_banjo_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.28, metalness: 0.12
    });
    const matMaple = makeMat('mat_banjo_maple', 'wood_natural', {
        color: '#E0C08E', roughness: 0.68, metalness: 0.02
    });
    const matStand = makeMat('mat_stand_steel', 'metal_hardware', {
        color: pal.stand, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTunerBody = makeMat('mat_tuner_body', 'secondary_trim', {
        color: '#232830', roughness: 0.42, metalness: 0.10
    });
    const matTunerLed = makeMat('mat_tuner_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBackSunburst = makeCanvasDecal('mat_resonator_sunburst', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0.0, '#E39A4A');
        grad.addColorStop(0.55, '#9F4D1E');
        grad.addColorStop(0.86, '#4A1F0E');
        grad.addColorStop(1.0, '#2A1208');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,246,229,0.85)';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(212,162,76,0.55)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.04 });

    const matHeadstockCrest = makeCanvasDecal('mat_headstock_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.32, h * 0.36);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESONATOR', w * 0.5, h * 0.76, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.14 });

    const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3A4A';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 9; i++) {
            const bx = w * (0.14 + i * 0.085);
            const isCenter = i === 4;
            ctx.fillStyle = isCenter ? '#36D67B' : (Math.abs(i - 4) <= 1 ? '#FF9E2C' : '#324252');
            ctx.fillRect(bx, h * 0.16, w * 0.055, isCenter ? h * 0.24 : h * 0.16);
        }
        ctx.fillStyle = '#36D67B';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G', w * 0.36, h * 0.68, w * 0.35);
        ctx.fillStyle = '#DCE8F2';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('440Hz', w * 0.70, h * 0.72, w * 0.42);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.16, metalness: 0.04,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_maple;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_banjo_resonator) matByName.mat_banjo_resonator.color.set(p.resonator);
        if (matByName.mat_banjo_neck) matByName.mat_banjo_neck.color.set(p.neck);
        if (matByName.mat_banjo_fretboard) matByName.mat_banjo_fretboard.color.set(p.fretboard);
        if (matByName.mat_banjo_head) matByName.mat_banjo_head.color.set(p.head);
        if (matByName.mat_banjo_hardware) matByName.mat_banjo_hardware.color.set(p.hardware);
        if (matByName.mat_banjo_pearl) matByName.mat_banjo_pearl.color.set(p.pearl);
        if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.stand);
        if (matByName.mat_tuner_led) {
            matByName.mat_tuner_led.color.set(g);
            setDayEmissive(matByName.mat_tuner_led, g, 0.28);
            setNightEmissive(matByName.mat_tuner_led, g, 1.45);
        }
        if (matByName.mat_tuner_screen) {
            setDayEmissive(matByName.mat_tuner_screen, g, 0.30);
            setNightEmissive(matByName.mat_tuner_screen, g, 1.35);
        }
    });

    const banjoGroup = makeGroup('banjo_instrument_group');
    banjoGroup.position.set(0, L.potCenterY, L.potCenterZ);
    animGroup.add(banjoGroup);

    // 1. Resonator Bowl (-Z convex back), Binding & Flange
    const resGeo = makeLatheProfile([
        [0, 0],
        [L.rResonator - 0.008 * S, 0],
        [L.rResonator, 0.008 * S],
        [L.rResonator, L.potBackD * 0.66],
        [L.rResonator * 0.94, L.potBackD * 0.84],
        [L.rResonator * 0.72, L.potBackD * 0.95],
        [L.rResonator * 0.36, L.potBackD * 0.99],
        [0, L.potBackD]
    ], 24);
    const resMesh = markNamedPart(makeMesh('banjo_resonator_bowl', resGeo, matResonator));
    resMesh.rotation.x = -Math.PI * 0.5;
    banjoGroup.add(resMesh);

    mountSurfaceDecal('banjo_resonator_back_decal', resMesh, matBackSunburst, [L.rResonator * 1.42, L.rResonator * 1.42], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: banjoGroup
    });

    const bindGeo = makeLatheProfile([
        [L.rResonator - 0.004 * S, 0.002 * S],
        [L.rResonator + 0.003 * S, 0.006 * S],
        [L.rResonator + 0.003 * S, 0.015 * S],
        [L.rResonator - 0.004 * S, 0.015 * S],
        [L.rResonator - 0.004 * S, 0.002 * S]
    ], 24);
    const bindFront = makeMesh('banjo_resonator_binding_front', bindGeo, matPearl);
    bindFront.rotation.x = -Math.PI * 0.5;
    const bindRear = makeMesh('banjo_resonator_binding_rear', bindGeo, matPearl);
    bindRear.rotation.x = -Math.PI * 0.5;
    bindRear.position.z = -L.potBackD * 0.58;
    bindRear.scale.set(0.985, 1, 0.985);
    banjoGroup.add(bindFront, bindRear);

    const flangeGeo = makeLatheProfile([
        [L.rHead - 0.004 * S, 0],
        [L.rFlange + 0.005 * S, 0],
        [L.rFlange + 0.005 * S, 0.011 * S],
        [L.rHead + 0.006 * S, 0.016 * S],
        [L.rHead - 0.004 * S, 0.016 * S],
        [L.rHead - 0.004 * S, 0]
    ], 24);
    const flangeMesh = markNamedPart(makeMesh('banjo_tone_flange', flangeGeo, matHardware));
    flangeMesh.rotation.x = Math.PI * 0.5;
    flangeMesh.position.z = -0.002 * S;
    banjoGroup.add(flangeMesh);

    // 2. Frosted Mylar Drumhead & Raised Tension Hoop (+Z)
    const headGeo = makeLatheProfile([
        [0, 0],
        [L.rHead, 0],
        [L.rHead, L.potFrontD * 0.72],
        [0, L.potFrontD * 0.72]
    ], 24);
    const headMesh = markNamedPart(makeMesh('banjo_drumhead', headGeo, matHead));
    headMesh.rotation.x = Math.PI * 0.5;
    banjoGroup.add(headMesh);

    const hoopGeo = makeLatheProfile([
        [L.rHead - 0.003 * S, L.potFrontD * 0.25],
        [L.rHead + 0.011 * S, L.potFrontD * 0.25],
        [L.rHead + 0.011 * S, L.potFrontD],
        [L.rHead - 0.001 * S, L.potFrontD],
        [L.rHead - 0.003 * S, L.potFrontD * 0.85],
        [L.rHead - 0.003 * S, L.potFrontD * 0.25]
    ], 24);
    const hoopMesh = markNamedPart(makeMesh('banjo_tension_hoop', hoopGeo, matHardware));
    hoopMesh.rotation.x = Math.PI * 0.5;
    banjoGroup.add(hoopMesh);

    // 3. Radial J-Hook Tension Brackets & Resonator Thumbscrews
    const rHook = L.rHead + 0.016 * S;
    const nutGeo = makeLatheProfile([
        [0, 0], [0.0048 * S, 0], [0.0052 * S, 0.014 * S], [0, 0.014 * S]
    ], 6);
    for (let i = 0; i < L.bracketCount; i++) {
        const ang = (i / L.bracketCount) * Math.PI * 2;
        const deg = ((ang * 180) / Math.PI) % 360;
        if ((deg > 78 && deg < 102) || (deg > 258 && deg < 282)) continue;
        const hx = Math.cos(ang) * rHook;
        const hy = Math.sin(ang) * rHook;
        makeStrutBetween(
            `banjo_jhook_${i}`,
            [hx, hy, -0.004 * S],
            [hx, hy, L.potFrontD + 0.002 * S],
            0.0024 * S,
            matSteel,
            { parent: banjoGroup, radialSeg: 6, embed: 0.003 * S }
        );
        const hNut = makeMesh(`banjo_hook_nut_${i}`, nutGeo, matHardware);
        hNut.rotation.x = Math.PI * 0.5;
        hNut.position.set(hx, hy, -0.008 * S);
        banjoGroup.add(hNut);
    }

    const thumbGeo = makeLatheProfile([
        [0, 0], [0.0045 * S, 0], [0.0045 * S, 0.008 * S],
        [0.009 * S, 0.010 * S], [0.009 * S, 0.017 * S], [0, 0.017 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const tx = Math.cos(ang) * (L.rResonator - 0.004 * S);
        const ty = Math.sin(ang) * (L.rResonator - 0.004 * S);
        const ts = makeMesh(`banjo_thumbscrew_${i}`, thumbGeo, matHardware);
        ts.position.set(tx, ty, -L.potBackD * 0.36);
        ts.rotation.z = ang - Math.PI * 0.5;
        banjoGroup.add(ts);
    }

    // 4. Sculpted Armrest (Lower-Right +X/+Y rim), Presto Tailpiece & 3-Footed Bridge
    const armPts = [];
    for (let i = 0; i <= 6; i++) {
        const a = -0.82 + (i / 6) * 1.02;
        armPts.push([Math.cos(a) * (L.rHead + 0.014 * S), Math.sin(a) * (L.rHead + 0.014 * S), L.potFrontD + 0.011 * S]);
    }
    const armrestMesh = markNamedPart(makeMesh(
        'banjo_armrest',
        makeTaperedTube(armPts, 0.012 * S, 12, 8, { profile: 'strap', aspect: 0.35, widthHint: [0, 0, 1] }),
        matHardware
    ));
    banjoGroup.add(armrestMesh);
    for (const a of [-0.66, 0.04]) {
        const rx = Math.cos(a) * (L.rHead + 0.010 * S);
        const ry = Math.sin(a) * (L.rHead + 0.010 * S);
        makeStrutBetween(`banjo_armrest_post_${a < 0 ? 'b' : 't'}`, [rx, ry, L.potFrontD - 0.004 * S], [rx, ry, L.potFrontD + 0.012 * S], 0.004 * S, matHardware, { parent: banjoGroup, radialSeg: 6 });
    }

    const tailMesh = markNamedPart(makeMesh(
        'banjo_tailpiece',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.016 * S, 0.006 * S, 2, 2.5, 0.84)),
        matHardware
    ));
    tailMesh.position.set(0, L.tailY + 0.022 * S, L.potFrontD + 0.004 * S);
    tailMesh.rotation.x = 0.16;
    const tailAnchor = makeMesh('banjo_tailpiece_bracket', makeRoundedBox(0.018 * S, 0.024 * S, 0.034 * S, 0.005 * S, 1, 2.5), matHardware);
    tailAnchor.position.set(0, L.tailY - 0.004 * S, L.potFrontD * 0.45);
    banjoGroup.add(tailMesh, tailAnchor);

    const bridgeBaseZ = L.potFrontD * 0.72;
    const bridgeH = 0.017 * S;
    const bridgeBody = markNamedPart(makeMesh('banjo_bridge_body', makeRoundedBox(0.056 * S, 0.008 * S, bridgeH * 0.65, 0.0025 * S, 1, 2.4), matMaple));
    bridgeBody.position.set(0, L.bridgeY, bridgeBaseZ + bridgeH * 0.58);
    const bridgeCap = makeMesh('banjo_bridge_ebony_cap', makeRoundedBox(0.056 * S, 0.006 * S, 0.004 * S, 0.0018 * S, 1, 2.5), matFretboard);
    bridgeCap.position.set(0, L.bridgeY, bridgeBaseZ + bridgeH);
    banjoGroup.add(bridgeBody, bridgeCap);
    for (const fx of [-0.022 * S, 0, 0.022 * S]) {
        const foot = makeMesh(`banjo_bridge_foot_${fx < 0 ? 'l' : (fx > 0 ? 'r' : 'c')}`, makeRoundedBox(0.010 * S, 0.009 * S, bridgeH * 0.48, 0.002 * S, 1, 2.4), matMaple);
        foot.position.set(fx, L.bridgeY, bridgeBaseZ + bridgeH * 0.20);
        banjoGroup.add(foot);
    }

    // 5. Sculpted Neck, Heel, Ebony Fingerboard, Frets & 5th-String Geared Peg (-X)
    const neckStartY = L.rHead - 0.004 * S;
    const neckMidY = neckStartY + L.neckLen * 0.5;
    const neckFrontZ = L.potFrontD * 0.76;
    const neckMesh = markNamedPart(makeMesh(
        'banjo_neck_shaft',
        makeRoundedBox(L.neckWBot, L.neckLen, L.neckThick, 0.009 * S, 2, 2.35, L.neckWTop / L.neckWBot),
        matNeck
    ));
    neckMesh.position.set(0, neckMidY, neckFrontZ - L.neckThick * 0.5);
    banjoGroup.add(neckMesh);

    const heelMesh = markNamedPart(makeMesh(
        'banjo_neck_heel',
        makeRoundedBox(L.neckWBot * 0.96, 0.068 * S, L.potBackD * 0.78, 0.012 * S, 2, 2.3, 0.68),
        matNeck
    ));
    heelMesh.position.set(0, neckStartY + 0.026 * S, -L.potBackD * 0.14);
    banjoGroup.add(heelMesh);

    const fbMesh = markNamedPart(makeMesh(
        'banjo_fingerboard',
        makeRoundedBox(L.neckWBot * 0.94, L.neckLen + 0.012 * S, L.fbThick, 0.003 * S, 2, 2.5, L.neckWTop / L.neckWBot),
        matFretboard
    ));
    fbMesh.position.set(0, neckMidY - 0.004 * S, neckFrontZ + L.fbThick * 0.45);
    banjoGroup.add(fbMesh);

    const fbSurfaceZ = neckFrontZ + L.fbThick * 0.95;
    const fretCount = 14;
    for (let i = 1; i <= fretCount; i++) {
        const t = i / (fretCount + 1);
        const fy = neckStartY + t * (L.neckLen - 0.02 * S);
        const fw = (L.neckWBot * (1 - t) + L.neckWTop * t) * 0.90;
        const fret = makeMesh(`banjo_fret_${i}`, makeRoundedBox(fw, 0.0026 * S, 0.0032 * S, 0.001 * S, 1, 2.4), matSteel);
        fret.position.set(0, fy, fbSurfaceZ + 0.0012 * S);
        banjoGroup.add(fret);
    }

    for (const frac of [0.16, 0.34, 0.50, 0.66, 0.84]) {
        const iy = neckStartY + frac * (L.neckLen - 0.03 * S);
        const inlay = makeMesh(`banjo_inlay_${Math.round(frac * 100)}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.0022 * S, 0.002 * S, 1, 2.5), matPearl);
        inlay.rotation.z = Math.PI * 0.25;
        inlay.position.set(0, iy, fbSurfaceZ + 0.001 * S);
        banjoGroup.add(inlay);
    }

    const nutMesh = markNamedPart(makeMesh('banjo_bone_nut', makeRoundedBox(L.neckWTop * 0.96, 0.008 * S, 0.007 * S, 0.002 * S, 1, 2.5), matPearl));
    nutMesh.position.set(0, L.nutY, fbSurfaceZ + 0.0025 * S);
    banjoGroup.add(nutMesh);

    // 5th-String Geared Peg on Left (-X) Edge at 5th Fret
    const fifthX = -(L.neckWBot * 0.36 + L.neckWTop * 0.64) * 0.52;
    const fifthHousing = markNamedPart(makeMesh('banjo_fifth_tuner_housing', makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matHardware));
    fifthHousing.position.set(fifthX - 0.006 * S, L.fifthFretY, neckFrontZ - 0.003 * S);
    const fifthPost = makeMesh('banjo_fifth_tuner_post', makeLatheProfile([[0, 0], [0.0035 * S, 0], [0.0035 * S, 0.016 * S], [0, 0.016 * S]], 8), matSteel);
    fifthPost.rotation.x = Math.PI * 0.5;
    fifthPost.position.set(fifthX - 0.004 * S, L.fifthFretY, fbSurfaceZ - 0.004 * S);
    const fifthButton = makeMesh('banjo_fifth_tuner_button', makeRoundedBox(0.016 * S, 0.011 * S, 0.007 * S, 0.003 * S, 1, 2.4), matPearl);
    fifthButton.position.set(fifthX - 0.022 * S, L.fifthFretY, neckFrontZ - 0.004 * S);
    banjoGroup.add(fifthHousing, fifthPost, fifthButton);

    // 6. Fiddle-Cut Peghead (Headstock) & 4 Planetary Tuning Machines
    const hsW = L.headStockW * 0.5;
    const hsH = L.headStockH;
    const hsPts = [
        [-L.neckWTop * 0.50, 0],
        [-hsW * 0.92, hsH * 0.24],
        [-hsW * 0.80, hsH * 0.52],
        [-hsW * 1.00, hsH * 0.78],
        [-hsW * 0.56, hsH * 0.94],
        [0, hsH],
        [hsW * 0.56, hsH * 0.94],
        [hsW * 1.00, hsH * 0.78],
        [hsW * 0.80, hsH * 0.52],
        [hsW * 0.92, hsH * 0.24],
        [L.neckWTop * 0.50, 0]
    ];
    const hsGeo = makeBeveledExtrude(hsPts, 0.018 * S, 0.0035 * S, { bevelSegments: 2, cornerRadius: 0.004 * S });
    const hsMesh = markNamedPart(makeMesh('banjo_headstock', hsGeo, matFretboard));
    hsMesh.position.set(0, L.nutY + 0.002 * S, neckFrontZ - 0.012 * S);
    banjoGroup.add(hsMesh);

    mountSurfaceDecal('banjo_headstock_crest_decal', hsMesh, matHeadstockCrest, [L.headStockW * 0.76, L.headStockH * 0.62], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: banjoGroup
    });

    const trussCover = makeMesh('banjo_truss_cover', makeRoundedBox(0.018 * S, 0.032 * S, 0.004 * S, 0.003 * S, 1, 2.4, 0.65), matPearl);
    trussCover.position.set(0, L.nutY + 0.022 * S, neckFrontZ + 0.008 * S);
    banjoGroup.add(trussCover);

    const tunerPostGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.020 * S], [0, 0.020 * S]], 8);
    const tunerBackGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.0085 * S, 0.016 * S], [0.004 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const tunerCoords = [
        { tag: 'l1', x: -hsW * 0.56, y: L.nutY + hsH * 0.34, sgn: -1 },
        { tag: 'l2', x: -hsW * 0.52, y: L.nutY + hsH * 0.72, sgn: -1 },
        { tag: 'r1', x: hsW * 0.56, y: L.nutY + hsH * 0.34, sgn: 1 },
        { tag: 'r2', x: hsW * 0.52, y: L.nutY + hsH * 0.72, sgn: 1 }
    ];
    for (const tc of tunerCoords) {
        const post = makeMesh(`banjo_tuner_post_${tc.tag}`, tunerPostGeo, matHardware);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(tc.x, tc.y, neckFrontZ + 0.002 * S);
        const housing = makeMesh(`banjo_tuner_housing_${tc.tag}`, tunerBackGeo, matHardware);
        housing.rotation.x = -Math.PI * 0.5;
        housing.position.set(tc.x, tc.y, neckFrontZ - 0.012 * S);
        const btn = makeMesh(`banjo_tuner_button_${tc.tag}`, makeRoundedBox(0.018 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4), matPearl);
        btn.position.set(tc.x + tc.sgn * 0.018 * S, tc.y, neckFrontZ - 0.024 * S);
        banjoGroup.add(post, housing, btn);
    }

    // 7. Five Tensioned Steel Strings (4 Full-Length + 1 Short 5th Drone String)
    const strBridgeZ = bridgeBaseZ + bridgeH + 0.0025 * S;
    const strNutZ = fbSurfaceZ + 0.006 * S;
    const strTailZ = L.potFrontD + 0.010 * S;
    const bridgeXs = [-0.020 * S, -0.010 * S, 0, 0.010 * S, 0.020 * S];
    const nutXs = [-0.012 * S, -0.004 * S, 0.004 * S, 0.012 * S];
    const postTargets = [
        [tunerCoords[0].x, tunerCoords[0].y, neckFrontZ + 0.014 * S],
        [tunerCoords[1].x, tunerCoords[1].y, neckFrontZ + 0.014 * S],
        [tunerCoords[3].x, tunerCoords[3].y, neckFrontZ + 0.014 * S],
        [tunerCoords[2].x, tunerCoords[2].y, neckFrontZ + 0.014 * S]
    ];

    // String 5 (Short Drone String on -X)
    makeStrutBetween('banjo_string_5_tail', [bridgeXs[0] * 0.65, L.tailY + 0.036 * S, strTailZ], [bridgeXs[0], L.bridgeY, strBridgeZ], 0.0014 * S, matSteel, { parent: banjoGroup, radialSeg: 5, shadow: false });
    makeStrutBetween('banjo_string_5_neck', [bridgeXs[0], L.bridgeY, strBridgeZ], [fifthX - 0.002 * S, L.fifthFretY, strNutZ], 0.0014 * S, matSteel, { parent: banjoGroup, radialSeg: 5, shadow: false });

    // Strings 4, 3, 2, 1 (Full Length)
    for (let i = 0; i < 4; i++) {
        const bx = bridgeXs[i + 1];
        const nx = nutXs[i];
        const idx = 4 - i;
        makeStrutBetween(`banjo_string_${idx}_tail`, [bx * 0.65, L.tailY + 0.036 * S, strTailZ], [bx, L.bridgeY, strBridgeZ], 0.0015 * S, matSteel, { parent: banjoGroup, radialSeg: 5, shadow: false });
        makeStrutBetween(`banjo_string_${idx}_neck`, [bx, L.bridgeY, strBridgeZ], [nx, L.nutY, strNutZ], 0.0015 * S, matSteel, { parent: banjoGroup, radialSeg: 5, shadow: false });
        makeStrutBetween(`banjo_string_${idx}_head`, [nx, L.nutY, strNutZ], postTargets[i], 0.0014 * S, matSteel, { parent: banjoGroup, radialSeg: 5, shadow: false });
    }

    // 8. Optional Clip-On Stage Headstock Tuner (+X upper peghead)
    if (L.hasClipTuner) {
        const tx = hsW * 0.96, ty = L.nutY + hsH * 0.80, tz = neckFrontZ - 0.004 * S;
        const clampMesh = makeMesh('tuner_clamp', makeRoundedBox(0.024 * S, 0.018 * S, 0.030 * S, 0.004 * S, 1, 2.5), matRubber);
        clampMesh.position.set(tx, ty, tz);
        makeStrutBetween('tuner_swivel_arm', [tx + 0.008 * S, ty, tz], [tx + 0.034 * S, ty + 0.014 * S, tz + 0.012 * S], 0.0045 * S, matTunerBody, { parent: banjoGroup, radialSeg: 6 });
        const screenBody = markNamedPart(makeMesh('tuner_display_body', makeRoundedBox(0.044 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.5), matTunerBody));
        screenBody.position.set(tx + 0.044 * S, ty + 0.020 * S, tz + 0.016 * S);
        banjoGroup.add(clampMesh, screenBody);
        mountSurfaceDecal('tuner_oled_decal', screenBody, matTunerScreen, [0.036 * S, 0.024 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: banjoGroup
        });
        const ledDot = makeMesh('tuner_status_led', makeRoundedBox(0.014 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.4), matTunerLed, false);
        ledDot.position.set(tx + 0.044 * S, ty + 0.037 * S, tz + 0.018 * S);
        banjoGroup.add(ledDot);
    }

    // Apply natural backward lean after decals are mounted in local axes
    banjoGroup.rotation.x = L.tiltRad;

    // 9. Stage A-Frame Stand OR Compact Showcase Display Cradle (Guaranteed y = 0 Floor Contact)
    const cosT = Math.cos(L.tiltRad);
    const sinT = Math.sin(L.tiltRad);
    const toWorld = (lx, ly, lz) => [
        lx,
        L.potCenterY + ly * cosT - lz * sinT,
        L.potCenterZ + ly * sinT + lz * cosT
    ];

    if (L.hasStageStand) {
        const legSpreadX = 0.21 * S;
        const topHubY = 0.48 * S;
        const topHubZ = -0.11 * S;
        const frontFootZ = 0.14 * S;
        const rearFootZ = -0.27 * S;
        const cradleY = L.potCenterY - L.rResonator * 0.94;
        const footGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stand_front_leg_${tag}`, [sgn * legSpreadX, 0.012 * S, frontFootZ], [sgn * 0.052 * S, topHubY, topHubZ], 0.011 * S, matStand, { parent: animGroup, embed: 0.012 * S });
            const fFoot = makeMesh(`stand_front_foot_${tag}`, footGeo, matRubber);
            fFoot.position.set(sgn * legSpreadX, 0, frontFootZ);
            animGroup.add(fFoot);

            const hookBaseX = sgn * 0.125 * S;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [hookBaseX, cradleY + 0.02 * S, 0.04 * S], [hookBaseX, cradleY - 0.012 * S, 0.145 * S], 0.011 * S, matRubber, { parent: animGroup, embed: 0.012 * S });
            const lip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.020 * S, 0.008 * S, 1, 2.4), matRubber);
            lip.position.set(hookBaseX, cradleY + 0.004 * S, 0.148 * S);
            animGroup.add(lip);
        }

        makeStrutBetween('stand_rear_leg', [0, 0.012 * S, rearFootZ], [0, topHubY, topHubZ], 0.012 * S, matStand, { parent: animGroup, embed: 0.012 * S });
        const rFoot = makeMesh('stand_rear_foot', footGeo, matRubber);
        rFoot.position.set(0, 0, rearFootZ);
        animGroup.add(rFoot);

        makeStrutBetween('stand_crossbar', [-0.155 * S, 0.14 * S, 0.075 * S], [0.155 * S, 0.14 * S, 0.075 * S], 0.009 * S, matStand, { parent: animGroup, embed: 0.012 * S });
        const hubBlock = markNamedPart(makeMesh('stand_top_hub', makeRoundedBox(0.125 * S, 0.042 * S, 0.048 * S, 0.010 * S, 2, 2.5), matStand));
        hubBlock.position.set(0, topHubY, topHubZ);
        animGroup.add(hubBlock);

        const neckContact = toWorld(0, L.rResonator + 0.09 * S, -L.neckThick * 0.8);
        makeStrutBetween('stand_neck_brace', [0, topHubY, topHubZ], neckContact, 0.010 * S, matStand, { parent: animGroup, embed: 0.012 * S });
        const neckPad = makeMesh('stand_neck_pad', makeRoundedBox(0.076 * S, 0.036 * S, 0.026 * S, 0.009 * S, 1, 2.4), matRubber);
        neckPad.position.set(neckContact[0], neckContact[1], neckContact[2] - 0.008 * S);
        animGroup.add(neckPad);

        const pickTray = makeMesh('stand_pick_tray', makeRoundedBox(0.088 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5), matStand);
        pickTray.position.set(0, 0.146 * S, 0.092 * S);
        animGroup.add(pickTray);
        footGeo.dispose();
    } else {
        const plinth = markNamedPart(makeMesh('banjo_cradle_plinth', makeRoundedBox(0.32 * S, 0.036 * S, 0.22 * S, 0.012 * S, 2, 2.4), matNeck));
        plinth.position.set(0, 0.018 * S, 0);
        const feltPad = makeMesh('banjo_cradle_felt', makeRoundedBox(0.24 * S, 0.010 * S, 0.14 * S, 0.004 * S, 1, 2.5), matRubber);
        feltPad.position.set(0, 0.039 * S, 0.01 * S);
        animGroup.add(plinth, feltPad);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = makeMesh(`banjo_cradle_cheek_${tag}`, makeRoundedBox(0.026 * S, 0.092 * S, 0.15 * S, 0.009 * S, 2, 2.4), matNeck);
            cheek.position.set(sgn * 0.115 * S, 0.072 * S, 0.01 * S);
            const trim = makeMesh(`banjo_cradle_trim_${tag}`, makeRoundedBox(0.030 * S, 0.016 * S, 0.155 * S, 0.004 * S, 1, 2.5), matHardware);
            trim.position.set(sgn * 0.115 * S, 0.034 * S, 0.01 * S);
            animGroup.add(cheek, trim);
        }
        const backPost = makeMesh('banjo_cradle_back_stop', makeRoundedBox(0.11 * S, 0.15 * S, 0.030 * S, 0.009 * S, 2, 2.4), matNeck);
        backPost.position.set(0, 0.105 * S, -0.078 * S);
        animGroup.add(backPost);
    }

    resGeo.dispose(); bindGeo.dispose(); flangeGeo.dispose(); headGeo.dispose();
    hoopGeo.dispose(); nutGeo.dispose(); thumbGeo.dispose(); hsGeo.dispose();
    tunerPostGeo.dispose(); tunerBackGeo.dispose();

    addSocket('grip', banjoGroup, [0, neckMidY, neckFrontZ], [0, 0, 0], { provides: 'tool', accepts: [] });
    if (L.hasStageStand) {
        addSocket('slot_1', animGroup, [0, 0.154 * S, 0.092 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        addSocket('slot_1', animGroup, [0.11 * S, 0.038 * S, 0.075 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(animGroup, { name: 'col_banjo_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}