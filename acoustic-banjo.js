// Asset: acoustic_banjo | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'acoustic_banjo',
    name: 'Acoustic Resonator Banjo',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_prop'],
    sceneTags: ['banjo', 'instrument', 'music', 'stage', 'folk', 'acoustic', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_maple', options: ['sunburst_maple', 'walnut_brass', 'midnight_bluegrass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.66, step: 0.05 },
        hasResonatorBack: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Stage Banjo', values: { colorway: 'sunburst_maple', accentColor: '', neckLength: 0.56, hasResonatorBack: true, hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Parlor Open-Back', values: { colorway: 'walnut_brass', accentColor: '', neckLength: 0.46, hasResonatorBack: false, hasStageStand: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Bluegrass Resonator', values: { colorway: 'sunburst_maple', accentColor: '#FF9E2C', neckLength: 0.66, hasResonatorBack: true, hasStageStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Stage Set', values: { colorway: 'midnight_bluegrass', accentColor: '#00E5FF', neckLength: 0.61, hasResonatorBack: true, hasStageStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clawhammer Stage Stand', values: { colorway: 'walnut_brass', accentColor: '#D4A24C', neckLength: 0.56, hasResonatorBack: false, hasStageStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_microphone_stand', 'acoustic_guitar_amp', 'wooden_stage_stool', 'vintage_accordion_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_maple', 'walnut_brass', 'midnight_bluegrass'], 'sunburst_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.46, 0.66, 0.56);
    const hasResonatorBack = options.hasResonatorBack !== undefined ? Boolean(options.hasResonatorBack) : true;
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasResonatorBack, hasStageStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_maple: { wood: '#B06A32', darkWood: '#4B2E1A', head: '#F5EBD6', metal: '#D4A24C', steel: '#C8D2DC', pearl: '#FFF6E5', frame: '#2E333B', glow: '#FF9E2C' },
        walnut_brass: { wood: '#6E4726', darkWood: '#3A2314', head: '#EFE2C6', metal: '#C9963E', steel: '#B8C4D0', pearl: '#F8EED8', frame: '#363C45', glow: '#FFB84D' },
        midnight_bluegrass: { wood: '#2B3A52', darkWood: '#1D222B', head: '#F2EFE8', metal: '#B8C4D0', steel: '#D4DEE8', pearl: '#EEF5FB', frame: '#22262E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPotVal = 0.165 * S;
    const potDepthVal = 0.068 * S;
    const tiltRad = hasStageStand ? -0.15 : 0.0;
    const potCenterYVal = hasStageStand ? (0.255 * S) : (rPotVal + 0.022 * S);
    const potCenterZVal = hasStageStand ? (0.045 * S) : 0.0;

    const L = strictLayout({
        S,
        rPot: rPotVal,
        rRimInner: rPotVal - 0.018 * S,
        rHead: rPotVal - 0.010 * S,
        rFlange: rPotVal + 0.017 * S,
        potDepth: potDepthVal,
        zFront: potDepthVal * 0.5,
        zBack: -potDepthVal * 0.5,
        resonatorDepth: 0.030 * S,
        neckL: neckLength * S,
        neckWBase: 0.056 * S,
        neckWNut: 0.038 * S,
        neckDepth: 0.024 * S,
        fretboardThick: 0.008 * S,
        headstockL: 0.148 * S,
        headstockW: 0.078 * S,
        headstockThick: 0.020 * S,
        bridgeY: -0.052 * S,
        bridgeH: 0.020 * S,
        tiltX: tiltRad,
        potCenterY: potCenterYVal,
        potCenterZ: potCenterZVal,
        hasResonatorBack,
        hasStageStand
    });

    const matWood = makeMat('mat_banjo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.54, metalness: 0.03, clearcoat: 0.28, clearcoatRoughness: 0.34,
        weathering: roleProfile.weatheringPreset
    });
    const matFretboard = makeMat('mat_banjo_fretboard', 'primary_surface', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matHead = makeMat('mat_banjo_head', 'cloth_accent', {
        color: pal.head, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_banjo_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_banjo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPearl = makeMat('mat_banjo_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.16, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_tuner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const headDecalMat = makeCanvasDecal('mat_banjo_head_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.strokeStyle = 'rgba(138, 92, 46, 0.55)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(182, 134, 66, 0.42)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.91, 0, Math.PI * 2);
        ctx.stroke();
        ctx.save();
        ctx.translate(cx, cy - h * 0.17);
        ctx.fillStyle = 'rgba(164, 114, 52, 0.48)';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rStar = i % 2 === 0 ? w * 0.085 : w * 0.032;
            const px = Math.cos(ang) * rStar;
            const py = Math.sin(ang) * rStar;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(92, 58, 28, 0.62)';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BLUEGRASS SPECIAL', cx, cy + h * 0.33, w * 0.64);
    }, { size: 512, roughness: 0.80, metalness: 0.0, clipCircle: true });

    const headstockDecalMat = makeCanvasDecal('mat_headstock_inlay', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.48;
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.14, cy);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banjo_wood) matByName.mat_banjo_wood.color.set(p.wood);
        if (matByName.mat_banjo_fretboard) matByName.mat_banjo_fretboard.color.set(p.darkWood);
        if (matByName.mat_banjo_head) matByName.mat_banjo_head.color.set(p.head);
        if (matByName.mat_banjo_brass) matByName.mat_banjo_brass.color.set(p.metal);
        if (matByName.mat_banjo_steel) matByName.mat_banjo_steel.color.set(p.steel);
        if (matByName.mat_banjo_pearl) matByName.mat_banjo_pearl.color.set(p.pearl);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_tuner_glow) {
            matByName.mat_tuner_glow.color.set(g);
            setDayEmissive(matByName.mat_tuner_glow, g, 0.30);
            setNightEmissive(matByName.mat_tuner_glow, g, 1.65);
        }
    });

    const banjoBodyGroup = markNamedPart(makeGroup('banjo_body_group'));
    banjoBodyGroup.position.set(0, L.potCenterY, L.potCenterZ);
    banjoBodyGroup.rotation.x = L.tiltX;
    animGroup.add(banjoBodyGroup);

    const segPot = lodSeg(28, 16);

    // 1. Primary Pot Rim, Tone Ring & Drum Head
    const rimGeo = makeLatheProfile([
        [L.rRimInner, L.zBack],
        [L.rPot, L.zBack],
        [L.rPot, L.zFront - 0.006 * S],
        [L.rPot - 0.005 * S, L.zFront],
        [L.rRimInner, L.zFront],
        [L.rRimInner, L.zBack]
    ], segPot);
    const rimMesh = markNamedPart(makeMesh('banjo_pot_rim', rimGeo, matWood));
    rimMesh.rotation.x = Math.PI * 0.5;
    banjoBodyGroup.add(rimMesh);
    rimGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [L.rHead - 0.002 * S, L.zFront - 0.012 * S],
        [L.rPot + 0.006 * S, L.zFront - 0.012 * S],
        [L.rPot + 0.007 * S, L.zFront + 0.006 * S],
        [L.rHead - 0.001 * S, L.zFront + 0.006 * S],
        [L.rHead - 0.002 * S, L.zFront - 0.012 * S]
    ], segPot);
    const hoopMesh = markNamedPart(makeMesh('banjo_tension_hoop', hoopGeo, matMetal));
    hoopMesh.rotation.x = Math.PI * 0.5;
    banjoBodyGroup.add(hoopMesh);
    hoopGeo.dispose();

    const zHeadSurf = L.zFront + 0.001 * S;
    const headGeo = makeLatheProfile([
        [0, zHeadSurf - 0.008 * S],
        [L.rHead, zHeadSurf - 0.008 * S],
        [L.rHead, zHeadSurf],
        [0, zHeadSurf]
    ], segPot);
    const headMesh = markNamedPart(makeMesh('banjo_drum_head', headGeo, matHead));
    headMesh.rotation.x = Math.PI * 0.5;
    banjoBodyGroup.add(headMesh);
    headGeo.dispose();

    const headDiam = L.rHead * 1.80;
    mountSurfaceDecal('banjo_head_artwork', headMesh, headDecalMat, [headDiam, headDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: banjoBodyGroup
    });

    // 10 Chunky Brass Tension Hooks & Rim Shoes around perimeter
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    const hookCount = 12;
    for (let i = 0; i < hookCount; i++) {
        const ang = (i / hookCount) * Math.PI * 2;
        const deg = (i / hookCount) * 360;
        if (Math.abs(deg - 90) < 18 || Math.abs(deg - 270) < 18) continue;
        const ux = Math.cos(ang), uy = Math.sin(ang);
        const rShoe = L.rPot + 0.005 * S;
        const shoe = makeMesh(`banjo_rim_shoe_${i}`, shoeGeo, matMetal);
        shoe.position.set(ux * rShoe, uy * rShoe, L.zBack + 0.022 * S);
        shoe.rotation.z = ang;
        banjoBodyGroup.add(shoe);

        const rHook = L.rPot + 0.009 * S;
        makeStrutBetween(
            `banjo_tension_hook_${i}`,
            [ux * rHook, uy * rHook, L.zBack + 0.014 * S],
            [ux * rHook, uy * rHook, L.zFront + 0.008 * S],
            0.0032 * S, matMetal, { parent: banjoBodyGroup, embed: 0.004 * S, radialSeg: 6 }
        );
    }
    shoeGeo.dispose();

    // Asymmetric Curved Brass Armrest (Viewer Left / Player Right Forearm at -X lower quadrant)
    const armPts = [];
    for (let i = 0; i <= 6; i++) {
        const a = Math.PI * 1.06 + (i / 6) * (Math.PI * 0.34);
        const rArm = L.rPot + 0.004 * S;
        armPts.push([Math.cos(a) * rArm, Math.sin(a) * rArm, zHeadSurf + 0.014 * S]);
    }
    const armrestGeo = makeTaperedTube(armPts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1] });
    const armrest = markNamedPart(makeMesh('banjo_armrest', armrestGeo, matMetal));
    banjoBodyGroup.add(armrest);
    armrestGeo.dispose();

    makeStrutBetween('banjo_armrest_post_a', [armPts[1][0], armPts[1][1], zHeadSurf + 0.012 * S], [armPts[1][0] * 0.97, armPts[1][1] * 0.97, L.zFront - 0.004 * S], 0.0045 * S, matMetal, { parent: banjoBodyGroup, embed: 0.005 * S });
    makeStrutBetween('banjo_armrest_post_b', [armPts[5][0], armPts[5][1], zHeadSurf + 0.012 * S], [armPts[5][0] * 0.97, armPts[5][1] * 0.97, L.zFront - 0.004 * S], 0.0045 * S, matMetal, { parent: banjoBodyGroup, embed: 0.005 * S });

    // 2. Back Detail: Resonator Back vs Open-Back Clawhammer Interior
    if (L.hasResonatorBack) {
        const flangeGeo = makeLatheProfile([
            [L.rPot - 0.004 * S, L.zBack - 0.004 * S],
            [L.rFlange, L.zBack - 0.004 * S],
            [L.rFlange, L.zBack + 0.007 * S],
            [L.rPot - 0.004 * S, L.zBack + 0.007 * S],
            [L.rPot - 0.004 * S, L.zBack - 0.004 * S]
        ], segPot);
        const flange = markNamedPart(makeMesh('banjo_resonator_flange', flangeGeo, matMetal));
        flange.rotation.x = Math.PI * 0.5;
        banjoBodyGroup.add(flange);
        flangeGeo.dispose();

        const resBackZ = L.zBack - L.resonatorDepth;
        const resGeo = makeLatheProfile([
            [0, L.zBack + 0.002 * S],
            [L.rFlange - 0.002 * S, L.zBack + 0.002 * S],
            [L.rFlange, L.zBack - 0.010 * S],
            [L.rFlange - 0.014 * S, resBackZ + 0.006 * S],
            [L.rFlange * 0.55, resBackZ + 0.001 * S],
            [0, resBackZ]
        ], segPot);
        const resMesh = markNamedPart(makeMesh('banjo_resonator_back', resGeo, matWood));
        resMesh.rotation.x = Math.PI * 0.5;
        banjoBodyGroup.add(resMesh);
        resGeo.dispose();

        const bindGeo = makeLatheProfile([
            [L.rFlange - 0.016 * S, resBackZ + 0.004 * S],
            [L.rFlange - 0.008 * S, resBackZ + 0.006 * S],
            [L.rFlange - 0.008 * S, resBackZ + 0.012 * S],
            [L.rFlange - 0.016 * S, resBackZ + 0.010 * S],
            [L.rFlange - 0.016 * S, resBackZ + 0.004 * S]
        ], segPot);
        const bindMesh = makeMesh('banjo_resonator_binding', bindGeo, matPearl);
        bindMesh.rotation.x = Math.PI * 0.5;
        banjoBodyGroup.add(bindMesh);
        bindGeo.dispose();

        const thumbGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S], [0, 0.010 * S]], 8);
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const screw = makeMesh(`banjo_res_thumbscrew_${k}`, thumbGeo, matMetal);
            screw.position.set(Math.cos(a) * (L.rFlange - 0.012 * S), Math.sin(a) * (L.rFlange - 0.012 * S), L.zBack - 0.012 * S);
            screw.rotation.z = a - Math.PI * 0.5;
            banjoBodyGroup.add(screw);
        }
        thumbGeo.dispose();
    } else {
        const dowelStick = markNamedPart(makeMesh('banjo_open_dowel_stick', makeRoundedBox(0.022 * S, L.rRimInner * 2.04, 0.020 * S, 0.004 * S, 1, 2.5), matWood));
        dowelStick.position.set(0, 0, L.zBack + 0.024 * S);
        const coordRod = makeStrutBetween('banjo_coordinator_rod', [0, -L.rRimInner, L.zBack + 0.012 * S], [0, L.rRimInner, L.zBack + 0.012 * S], 0.004 * S, matMetal, { parent: banjoBodyGroup, embed: 0.012 * S });
        const toneBar = makeMesh('banjo_interior_brace', makeRoundedBox(L.rRimInner * 1.98, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4), matWood);
        toneBar.position.set(0, -0.02 * S, L.zBack + 0.036 * S);
        const innerPlaque = makeMesh('banjo_maker_plaque', makeRoundedBox(0.068 * S, 0.040 * S, 0.004 * S, 0.002 * S, 1, 2.4), matPearl);
        innerPlaque.position.set(0, 0.045 * S, zHeadSurf - 0.010 * S);
        banjoBodyGroup.add(dowelStick, toneBar, innerPlaque);
        if (coordRod) coordRod.castShadow = true;
    }

    // 3. Tailpiece & 3-Footed Maple/Ebony Bridge
    const tailpiece = markNamedPart(makeMesh('banjo_tailpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.5, 0.84)), matMetal));
    tailpiece.position.set(0, -L.rPot + 0.016 * S, zHeadSurf + 0.012 * S);
    const tailBracket = makeMesh('banjo_tailpiece_bracket', makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.5), matMetal);
    tailBracket.position.set(0, -L.rPot - 0.002 * S, L.zFront - 0.002 * S);
    banjoBodyGroup.add(tailpiece, tailBracket);

    const bridgeBase = markNamedPart(makeMesh('banjo_bridge_maple', makeRoundedBox(0.064 * S, 0.012 * S, L.bridgeH, 0.003 * S, 1, 2.5), matWood));
    bridgeBase.position.set(0, L.bridgeY, zHeadSurf + L.bridgeH * 0.5 - 0.002 * S);
    const bridgeCap = makeMesh('banjo_bridge_ebony_cap', makeRoundedBox(0.066 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5), matFretboard);
    bridgeCap.position.set(0, L.bridgeY, zHeadSurf + L.bridgeH + 0.001 * S);
    banjoBodyGroup.add(bridgeBase, bridgeCap);

    // 4. Sculpted Neck, Heel, Fretboard, Frets, Nut & 5th-String Drone Peg
    const yNeckStart = L.rPot - 0.008 * S;
    const yNut = L.rPot + L.neckL;
    const zFretFace = zHeadSurf + 0.008 * S;

    const neckHeel = markNamedPart(makeMesh('banjo_neck_heel', makeRoundedBox(L.neckWBase * 1.12, 0.056 * S, L.potDepth * 0.88, 0.010 * S, 2, 2.4, 0.82), matWood));
    neckHeel.position.set(0, L.rPot - 0.008 * S, 0);
    const heelCap = makeMesh('banjo_heel_cap', makeRoundedBox(L.neckWBase * 0.94, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.5), matPearl);
    heelCap.position.set(0, L.rPot - 0.036 * S, L.zBack + 0.014 * S);
    banjoBodyGroup.add(neckHeel, heelCap);

    const neckLoftGeo = makeLoftSurface(
        [[0, yNeckStart, zFretFace - L.fretboardThick], [0, yNeckStart + L.neckL * 0.5, zFretFace - L.fretboardThick], [0, yNut + 0.008 * S, zFretFace - L.fretboardThick]],
        [
            { t: 0, profile: 'd_trim', scaleX: L.neckDepth, scaleY: L.neckWBase * 0.5 },
            { t: 0.5, profile: 'd_trim', scaleX: L.neckDepth * 0.90, scaleY: (L.neckWBase + L.neckWNut) * 0.25 },
            { t: 1, profile: 'd_trim', scaleX: L.neckDepth * 0.82, scaleY: L.neckWNut * 0.5 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('banjo_neck_shaft', neckLoftGeo, matWood));
    banjoBodyGroup.add(neckMesh);
    neckLoftGeo.dispose();

    const fretBoardMesh = markNamedPart(makeMesh(
        'banjo_fretboard',
        makeRoundedBox(L.neckWBase, L.neckL + 0.016 * S, L.fretboardThick, 0.0025 * S, 1, 2.5, L.neckWNut / L.neckWBase),
        matFretboard
    ));
    fretBoardMesh.position.set(0, yNeckStart + L.neckL * 0.5, zFretFace - L.fretboardThick * 0.5);
    banjoBodyGroup.add(fretBoardMesh);

    const fretCount = 12;
    const inlayFrets = new Set([2, 4, 6, 9, 11]);
    for (let f = 1; f <= fretCount; f++) {
        const u = f / (fretCount + 1);
        const fy = yNut - (1 - Math.pow(0.89, f * 1.15)) * (L.neckL * 0.94);
        const wAtFret = L.neckWNut + (L.neckWBase - L.neckWNut) * (1 - (fy - yNeckStart) / L.neckL);
        const fretBar = makeMesh(`banjo_fret_${f}`, makeRoundedBox(wAtFret * 0.96, 0.0032 * S, 0.004 * S, 0.001 * S, 1, 2.5), matSteel);
        fretBar.position.set(0, fy, zFretFace + 0.0012 * S);
        banjoBodyGroup.add(fretBar);
        if (inlayFrets.has(f)) {
            const inlay = makeMesh(`banjo_inlay_${f}`, makeRoundedBox(0.009 * S, 0.009 * S, 0.0025 * S, 0.0015 * S, 1, 2.4), matPearl);
            inlay.position.set(0, fy + 0.016 * S, zFretFace + 0.0008 * S);
            inlay.rotation.z = Math.PI * 0.25;
            banjoBodyGroup.add(inlay);
        }
    }

    const nutMesh = makeMesh('banjo_nut', makeRoundedBox(L.neckWNut + 0.002 * S, 0.009 * S, 0.009 * S, 0.002 * S, 1, 2.5), matPearl);
    nutMesh.position.set(0, yNut + 0.003 * S, zFretFace + 0.003 * S);
    banjoBodyGroup.add(nutMesh);

    // 5th-String Drone Peg on +X side of neck (~5th fret)
    const yFifthPeg = yNeckStart + L.neckL * 0.62;
    const xFifthNeck = (L.neckWNut + (L.neckWBase - L.neckWNut) * 0.38) * 0.5;
    makeStrutBetween('banjo_fifth_peg_shaft', [xFifthNeck - 0.006 * S, yFifthPeg, zFretFace - 0.010 * S], [xFifthNeck + 0.026 * S, yFifthPeg, zFretFace - 0.010 * S], 0.0045 * S, matMetal, { parent: banjoBodyGroup, embed: 0.004 * S });
    const fifthButton = markNamedPart(makeMesh('banjo_fifth_peg_button', makeRoundedBox(0.014 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.4), matPearl));
    fifthButton.position.set(xFifthNeck + 0.030 * S, yFifthPeg, zFretFace - 0.010 * S);
    const fifthPip = makeMesh('banjo_fifth_pip', makeRoundedBox(0.006 * S, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.4), matPearl);
    fifthPip.position.set(xFifthNeck - 0.004 * S, yFifthPeg + 0.006 * S, zFretFace + 0.003 * S);
    banjoBodyGroup.add(fifthButton, fifthPip);

    // 5. Sculpted Fiddle-Cut Headstock, 4 Geared Tuners & Clip-On Stage Tuner
    const hsGroup = markNamedPart(makeGroup('banjo_headstock_group'));
    hsGroup.position.set(0, yNut + 0.004 * S, zFretFace - L.headstockThick * 0.45);
    hsGroup.rotation.x = -0.14;
    banjoBodyGroup.add(hsGroup);

    const hw = L.headstockW * 0.5;
    const hl = L.headstockL;
    const hsPts = [
        [-L.neckWNut * 0.50, 0],
        [-hw * 0.88, hl * 0.24],
        [-hw * 0.72, hl * 0.52],
        [-hw, hl * 0.80],
        [-hw * 0.52, hl * 0.96],
        [0, hl],
        [hw * 0.52, hl * 0.96],
        [hw, hl * 0.80],
        [hw * 0.72, hl * 0.52],
        [hw * 0.88, hl * 0.24],
        [L.neckWNut * 0.50, 0]
    ];
    const hsGeo = makeBeveledExtrude(hsPts, L.headstockThick, 0.0035 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
    const hsMesh = markNamedPart(makeMesh('banjo_headstock', hsGeo, matFretboard));
    hsGroup.add(hsMesh);
    hsGeo.dispose();

    mountSurfaceDecal('banjo_headstock_inlay', hsMesh, headstockDecalMat, [L.headstockW * 0.52, L.headstockL * 0.42], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.006 * S], parent: hsGroup
    });

    const tunerRows = [
        { tag: 'l1', sgn: 1, y: hl * 0.34, x: hw * 0.52 },
        { tag: 'l2', sgn: 1, y: hl * 0.72, x: hw * 0.62 },
        { tag: 'r1', sgn: -1, y: hl * 0.34, x: hw * 0.52 },
        { tag: 'r2', sgn: -1, y: hl * 0.72, x: hw * 0.62 }
    ];
    const gearGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 8);
    const btnGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    for (const tr of tunerRows) {
        const px = tr.sgn * tr.x;
        const post = makeStrutBetween(`banjo_tuner_post_${tr.tag}`, [px, tr.y, -L.headstockThick * 0.5], [px, tr.y, L.headstockThick * 0.5 + 0.014 * S], 0.004 * S, matMetal, { parent: hsGroup, embed: 0.003 * S });
        const gear = makeMesh(`banjo_tuner_gear_${tr.tag}`, gearGeo, matMetal);
        gear.position.set(px, tr.y, -L.headstockThick * 0.5 - 0.012 * S);
        gear.rotation.x = Math.PI * 0.5;
        makeStrutBetween(`banjo_tuner_stem_${tr.tag}`, [px, tr.y, -L.headstockThick * 0.5 - 0.006 * S], [tr.sgn * (hw + 0.018 * S), tr.y, -L.headstockThick * 0.5 - 0.006 * S], 0.0035 * S, matMetal, { parent: hsGroup, embed: 0.004 * S });
        const btn = makeMesh(`banjo_tuner_btn_${tr.tag}`, btnGeo, matPearl);
        btn.position.set(tr.sgn * (hw + 0.024 * S), tr.y, -L.headstockThick * 0.5 - 0.006 * S);
        hsGroup.add(gear, btn);
        if (post) post.castShadow = true;
    }
    gearGeo.dispose();
    btnGeo.dispose();

    // Clip-on Digital Stage Tuner on upper -X headstock corner (Asymmetric Hero Accent + NightMode)
    const clipBody = markNamedPart(makeMesh('banjo_clip_tuner', makeRoundedBox(0.036 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.5), matFrame));
    clipBody.position.set(-hw * 0.85, hl * 0.94, L.headstockThick * 0.5 + 0.010 * S);
    clipBody.rotation.z = 0.24;
    const clipScreen = makeMesh('banjo_clip_tuner_led', makeRoundedBox(0.026 * S, 0.014 * S, 0.004 * S, 0.0015 * S, 1, 2.4), matGlow, false);
    clipScreen.position.set(-hw * 0.85, hl * 0.94, L.headstockThick * 0.5 + 0.016 * S);
    clipScreen.rotation.z = 0.24;
    makeStrutBetween('banjo_clip_tuner_clamp', [-hw * 0.72, hl * 0.86, 0], [-hw * 0.84, hl * 0.92, L.headstockThick * 0.5 + 0.008 * S], 0.004 * S, matRubber, { parent: hsGroup, embed: 0.005 * S });
    hsGroup.add(clipBody, clipScreen);

    // 6. Five Tensioned Steel Strings (Tailpiece -> Bridge -> Nut / 5th-Fret Drone Pip)
    const zTailStr = zHeadSurf + 0.016 * S;
    const zBridgeStr = zHeadSurf + L.bridgeH + 0.004 * S;
    const zNutStr = zFretFace + 0.007 * S;
    const rString = 0.0016 * S;
    for (let s = 0; s < 5; s++) {
        const frac = (s - 2) / 2;
        const xTail = frac * 0.016 * S;
        const xBridge = frac * 0.023 * S;
        const xNut = frac * (L.neckWNut * 0.36);
        makeStrutBetween(`banjo_str_low_${s}`, [xTail, -L.rPot + 0.036 * S, zTailStr], [xBridge, L.bridgeY, zBridgeStr], rString, matSteel, { parent: banjoBodyGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        if (s === 4) {
            makeStrutBetween('banjo_str_drone_5', [xBridge, L.bridgeY, zBridgeStr], [xFifthNeck - 0.004 * S, yFifthPeg + 0.006 * S, zFretFace + 0.006 * S], rString, matSteel, { parent: banjoBodyGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        } else {
            makeStrutBetween(`banjo_str_neck_${s}`, [xBridge, L.bridgeY, zBridgeStr], [xNut, yNut + 0.004 * S, zNutStr], rString, matSteel, { parent: banjoBodyGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        }
    }

    // 7. Folding A-Frame Stage Stand vs Low-Profile Display Chock
    const standGroup = markNamedPart(makeGroup('banjo_support_group'));
    animGroup.add(standGroup);

    if (L.hasStageStand) {
        const cosT = Math.cos(L.tiltX), sinT = Math.sin(L.tiltX);
        const legHalfW = 0.145 * S;
        const zFrontFoot = 0.175 * S;
        const zRearFoot = -0.205 * S;
        const apexY = L.potCenterY + 0.155 * S;
        const apexZ = L.potCenterZ - 0.095 * S;
        const footY = 0.014 * S;

        const rFoot = 0.016 * S;
        const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.88, 0.026 * S], [0, 0.026 * S]], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const fx = sx * legHalfW;
            const ax = sx * (legHalfW * 0.62);
            makeStrutBetween(`stand_leg_front_${tag}`, [fx, footY, zFrontFoot], [ax, apexY, apexZ], 0.011 * S, matFrame, { parent: standGroup, embed: 0.010 * S });
            makeStrutBetween(`stand_leg_rear_${tag}`, [fx, footY, zRearFoot], [ax, apexY, apexZ], 0.011 * S, matFrame, { parent: standGroup, embed: 0.010 * S });

            const fFront = makeMesh(`stand_foot_f_${tag}`, footGeo, matRubber);
            fFront.position.set(fx, 0, zFrontFoot);
            const fRear = makeMesh(`stand_foot_b_${tag}`, footGeo, matRubber);
            fRear.position.set(fx, 0, zRearFoot);
            standGroup.add(fFront, fRear);

            // Lower foam-padded cradle arm physically cradling bottom rim of pot
            const cradleY = L.potCenterY - L.rPot * 0.88 * cosT;
            const cradleZ = L.potCenterZ + L.rPot * 0.88 * sinT;
            const armRootY = footY + (apexY - footY) * 0.36;
            const armRootZ = zFrontFoot + (apexZ - zFrontFoot) * 0.36;
            const armRootX = fx + (ax - fx) * 0.36;
            makeStrutBetween(`stand_cradle_arm_${tag}`, [armRootX, armRootY, armRootZ], [sx * 0.095 * S, cradleY - 0.014 * S, cradleZ + 0.068 * S], 0.012 * S, matRubber, { parent: standGroup, embed: 0.012 * S });
            const tipCap = makeMesh(`stand_cradle_tip_${tag}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.4), matRubber);
            tipCap.position.set(sx * 0.095 * S, cradleY + 0.004 * S, cradleZ + 0.072 * S);
            standGroup.add(tipCap);
        }
        footGeo.dispose();

        // Crossbar & Upper Backrest Hub
        makeStrutBetween('stand_crossbar_rear', [-legHalfW * 0.86, 0.14 * S, zRearFoot * 0.70 + apexZ * 0.30], [legHalfW * 0.86, 0.14 * S, zRearFoot * 0.70 + apexZ * 0.30], 0.009 * S, matFrame, { parent: standGroup, embed: 0.010 * S });
        const apexHub = makeMesh('stand_apex_hub', makeRoundedBox(legHalfW * 1.48, 0.034 * S, 0.034 * S, 0.009 * S, 2, 2.5), matFrame);
        apexHub.position.set(0, apexY, apexZ);
        const backPadZ = L.potCenterZ - (L.potDepth * 0.5 + (L.hasResonatorBack ? L.resonatorDepth : 0.004 * S)) * cosT - 0.010 * S;
        const backPad = makeMesh('stand_backrest_pad', makeRoundedBox(0.14 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, 2.4), matRubber);
        backPad.position.set(0, apexY - 0.020 * S, backPadZ);
        backPad.rotation.x = L.tiltX;
        makeStrutBetween('stand_backrest_bridge', [0, apexY, apexZ], [0, apexY - 0.020 * S, backPadZ], 0.010 * S, matFrame, { parent: standGroup, embed: 0.010 * S });
        standGroup.add(apexHub, backPad);
    } else {
        const chock = markNamedPart(makeMesh('banjo_floor_chock', makeRoundedBox(0.16 * S, 0.034 * S, 0.11 * S, 0.010 * S, 2, 2.5), matWood));
        chock.position.set(0, 0.017 * S, 0);
        const chockPad = makeMesh('banjo_floor_chock_pad', makeRoundedBox(0.12 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.4), matRubber);
        chockPad.position.set(0, 0.032 * S, 0);
        standGroup.add(chock, chockPad);
    }

    addSocket('grip', banjoBodyGroup, [0, L.rPot + L.neckL * 0.55, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('front_entry', animGroup, [0, 0, 0.28 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(banjoBodyGroup, { name: 'col_banjo_body', type: 'box', parentNode: banjoBodyGroup, layer: 'prop' });
    if (L.hasStageStand) {
        addAutoCollider(standGroup, { name: 'col_banjo_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}