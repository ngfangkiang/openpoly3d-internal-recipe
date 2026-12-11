// Asset: round_banjo | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted 5-string round banjo on an A-frame stage stand with toggleable resonator back & clip-on tuner.

export const meta = {
    id: 'round_banjo',
    name: 'Round 5-String Banjo',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_instrument', 'musical_prop', 'floor_display'],
    sceneTags: ['banjo', 'music', 'instrument', 'acoustic', 'stage', 'folk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_maple', options: ['sunburst_maple', 'walnut_brass', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potDiameter: { type: 'number', group: 'proportion', default: 0.34, min: 0.30, max: 0.38, step: 0.02 },
        hasResonatorBack: { type: 'boolean', group: 'structure', default: true },
        hasClipTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Resonator', values: { colorway: 'sunburst_maple', accentColor: '', potDiameter: 0.34, hasResonatorBack: true, hasClipTuner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open-Back Parlor', values: { colorway: 'walnut_brass', accentColor: '', potDiameter: 0.30, hasResonatorBack: false, hasClipTuner: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Bluegrass Stage', values: { colorway: 'sunburst_maple', accentColor: '', potDiameter: 0.38, hasResonatorBack: true, hasClipTuner: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Stage Night Encore', values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', potDiameter: 0.36, hasResonatorBack: true, hasClipTuner: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Clawhammer Folk', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', potDiameter: 0.32, hasResonatorBack: false, hasClipTuner: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_acoustic_guitar', 'vintage_tube_amplifier', 'wooden_music_stand', 'stage_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, cloneGeoSafe,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_maple', 'walnut_brass', 'midnight_ebony'], 'sunburst_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potDiameter = clamp(options.potDiameter, 0.30, 0.38, 0.34);
    const hasResonatorBack = options.hasResonatorBack !== undefined ? Boolean(options.hasResonatorBack) : true;
    const hasClipTuner = options.hasClipTuner !== undefined ? Boolean(options.hasClipTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, potDiameter, hasResonatorBack, hasClipTuner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_maple: { wood: '#A85E2A', darkWood: '#4A2B18', head: '#F7EFE0', hardware: '#D8A84E', stand: '#2E343E', inlay: '#EEF8FA', glow: '#39FF88' },
        walnut_brass: { wood: '#6F4628', darkWood: '#382214', head: '#F2E6CE', hardware: '#CCA04A', stand: '#3A3E46', inlay: '#F6EFE2', glow: '#FF9E2C' },
        midnight_ebony: { wood: '#2B303A', darkWood: '#191C22', head: '#EAEFF4', hardware: '#C4CFD9', stand: '#20242C', inlay: '#D4F4FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPot: potDiameter * 0.5 * S,
        rFlange: (potDiameter * 0.5 + 0.020) * S,
        rRimInner: (potDiameter * 0.5 - 0.022) * S,
        potFrontZ: 0.038 * S,
        potBackZ: -0.042 * S,
        resBackZ: -0.068 * S,
        neckLen: 0.52 * S,
        neckBaseW: 0.044 * S,
        neckNutW: 0.032 * S,
        neckThick: 0.026 * S,
        headLen: 0.165 * S,
        cradleY: (potDiameter * 0.5 + 0.115) * S,
        tiltRad: -0.175,
        standW: (potDiameter * 0.82) * S,
        standD: 0.34 * S,
        rStandTube: 0.011 * S,
        hasResonatorBack: hasResonatorBack ? 1 : 0,
        hasClipTuner: hasClipTuner ? 1 : 0
    });

    const matWood = makeMat('mat_banjo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matFretboard = makeMat('mat_banjo_fretboard', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matHead = makeMat('mat_banjo_head', 'primary_surface', {
        color: pal.head, roughness: 0.56, metalness: 0.0, surfaceFinish: 'matte', aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_banjo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrings = makeMat('mat_banjo_strings', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStand = makeMat('mat_banjo_stand', 'metal_hardware', {
        color: pal.stand, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_banjo_rubber', 'secondary_trim', {
        color: '#262930', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'rubber'
    });
    const matInlay = makeMat('mat_banjo_inlay', 'glass_clear', {
        color: pal.inlay, roughness: 0.14, metalness: 0.18
    });
    const matGlow = makeMat('mat_banjo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalHead = makeCanvasDecal('decal_banjo_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(130, 88, 44, 0.42)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(180, 134, 62, 0.34)';
        ctx.lineWidth = w * 0.006;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(92, 60, 32, 0.62)';
        ctx.font = `bold ${Math.round(w * 0.052)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY ACOUSTICS', cx, cy - r * 0.52, w * 0.62);
        ctx.font = `${Math.round(w * 0.036)}px Georgia, serif`;
        ctx.fillText('5-STRING MASTER', cx, cy - r * 0.41, w * 0.52);
        ctx.fillStyle = 'rgba(186, 144, 72, 0.45)';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.11 : r * 0.045;
            const px = cx + Math.cos(ang) * rad;
            const py = cy - r * 0.25 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.58, metalness: 0.0 });

    const decalTuner = makeCanvasDecal('decal_banjo_tuner', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#243448';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const bars = 9;
        for (let i = 0; i < bars; i++) {
            const bx = w * 0.14 + (i / (bars - 1)) * (w * 0.72);
            const isCenter = i === 4;
            ctx.fillStyle = isCenter ? '#39FF88' : (i < 4 ? '#FF9E2C' : '#38BDF8');
            const bh = isCenter ? h * 0.24 : h * 0.14;
            ctx.fillRect(bx - 5, h * 0.16 + (h * 0.24 - bh), 10, bh);
        }
        ctx.fillStyle = '#39FF88';
        ctx.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('G', w * 0.5, h * 0.78, w * 0.65);
        ctx.fillStyle = '#8AA8C4';
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('440Hz', w * 0.5, h * 0.92, w * 0.65);
    }, { size: 256, transparent: false, roughness: 0.14, metalness: 0.05, dayEmissive: '#39FF88', dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banjo_wood) matByName.mat_banjo_wood.color.set(p.wood);
        if (matByName.mat_banjo_fretboard) matByName.mat_banjo_fretboard.color.set(p.darkWood);
        if (matByName.mat_banjo_head) matByName.mat_banjo_head.color.set(p.head);
        if (matByName.mat_banjo_hardware) matByName.mat_banjo_hardware.color.set(p.hardware);
        if (matByName.mat_banjo_stand) matByName.mat_banjo_stand.color.set(p.stand);
        if (matByName.mat_banjo_inlay) matByName.mat_banjo_inlay.color.set(p.inlay);
        if (matByName.mat_banjo_glow) {
            matByName.mat_banjo_glow.color.set(g);
            setDayEmissive(matByName.mat_banjo_glow, g, 0.28);
            setNightEmissive(matByName.mat_banjo_glow, g, 1.55);
        }
        if (matByName.decal_banjo_tuner) {
            setDayEmissive(matByName.decal_banjo_tuner, '#39FF88', 0.35);
            setNightEmissive(matByName.decal_banjo_tuner, g, 1.45);
        }
    });

    // ---- 1. Banjo Main Assembly (Tilted cleanly on A-Frame Stand) ----
    const banjoGroup = makeGroup('banjo_body_group');
    banjoGroup.position.set(0, L.cradleY, 0.015 * S);
    banjoGroup.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(banjoGroup);

    // Round Drumhead (Watertight front disc)
    const headGeo = makeLatheProfile([
        [0, L.potFrontZ - 0.012 * S],
        [L.rPot - 0.004 * S, L.potFrontZ - 0.012 * S],
        [L.rPot - 0.004 * S, L.potFrontZ - 0.002 * S],
        [L.rPot - 0.007 * S, L.potFrontZ],
        [0, L.potFrontZ]
    ], 28);
    const drumhead = markNamedPart(makeMesh('banjo_drumhead', headGeo, matHead));
    drumhead.rotation.x = Math.PI * 0.5;
    banjoGroup.add(drumhead);
    headGeo.dispose();

    mountSurfaceDecal('banjo_head_rosette_decal', drumhead, decalHead, [L.rPot * 1.46, L.rPot * 1.46], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: banjoGroup
    });

    // Tension Hoop (Brass collar framing drumhead)
    const hoopGeo = makeLatheProfile([
        [L.rPot - 0.005 * S, L.potFrontZ - 0.014 * S],
        [L.rPot + 0.007 * S, L.potFrontZ - 0.014 * S],
        [L.rPot + 0.008 * S, L.potFrontZ + 0.005 * S],
        [L.rPot + 0.003 * S, L.potFrontZ + 0.008 * S],
        [L.rPot - 0.005 * S, L.potFrontZ + 0.004 * S],
        [L.rPot - 0.005 * S, L.potFrontZ - 0.014 * S]
    ], 28);
    const tensionHoop = markNamedPart(makeMesh('banjo_tension_hoop', bakeConvexEdgeHighlight(hoopGeo), matBrass));
    tensionHoop.rotation.x = Math.PI * 0.5;
    banjoGroup.add(tensionHoop);
    hoopGeo.dispose();

    // Wooden Rim + Resonator Back OR Open-Back Hollow Cavity
    if (hasResonatorBack) {
        const rimGeo = makeLatheProfile([
            [0, L.potBackZ],
            [L.rPot, L.potBackZ],
            [L.rPot, L.potFrontZ - 0.010 * S],
            [0, L.potFrontZ - 0.010 * S]
        ], 28);
        const rimMesh = markNamedPart(makeMesh('banjo_pot_rim', rimGeo, matWood));
        rimMesh.rotation.x = Math.PI * 0.5;
        banjoGroup.add(rimMesh);
        rimGeo.dispose();

        const flangeGeo = makeLatheProfile([
            [L.rPot - 0.006 * S, -0.014 * S],
            [L.rFlange, -0.014 * S],
            [L.rFlange + 0.003 * S, -0.006 * S],
            [L.rFlange, 0.004 * S],
            [L.rPot - 0.006 * S, 0.004 * S],
            [L.rPot - 0.006 * S, -0.014 * S]
        ], 28);
        const flangeMesh = markNamedPart(makeMesh('banjo_resonator_flange', bakeConvexEdgeHighlight(flangeGeo), matBrass));
        flangeMesh.rotation.x = Math.PI * 0.5;
        banjoGroup.add(flangeMesh);
        flangeGeo.dispose();

        const resGeo = makeLatheProfile([
            [0, L.resBackZ],
            [L.rPot * 0.52, L.resBackZ + 0.004 * S],
            [L.rPot * 0.88, L.resBackZ + 0.014 * S],
            [L.rFlange - 0.002 * S, -0.036 * S],
            [L.rFlange - 0.002 * S, -0.012 * S],
            [L.rPot * 0.85, -0.012 * S],
            [0, -0.012 * S]
        ], 28);
        const resMesh = markNamedPart(makeMesh('banjo_resonator_back', resGeo, matWood));
        resMesh.rotation.x = Math.PI * 0.5;
        banjoGroup.add(resMesh);
        resGeo.dispose();

        const bindGeo = makeLatheProfile([
            [L.rFlange - 0.006 * S, -0.038 * S],
            [L.rFlange + 0.002 * S, -0.038 * S],
            [L.rFlange + 0.002 * S, -0.030 * S],
            [L.rFlange - 0.006 * S, -0.030 * S],
            [L.rFlange - 0.006 * S, -0.038 * S]
        ], 28);
        const bindMesh = makeMesh('banjo_resonator_binding', bindGeo, matInlay);
        bindMesh.rotation.x = Math.PI * 0.5;
        banjoGroup.add(bindMesh);
        bindGeo.dispose();
    } else {
        const openRimGeo = makeLatheProfile([
            [L.rRimInner, L.potBackZ],
            [L.rPot, L.potBackZ],
            [L.rPot + 0.002 * S, L.potBackZ + 0.006 * S],
            [L.rPot, L.potFrontZ - 0.010 * S],
            [L.rRimInner, L.potFrontZ - 0.010 * S],
            [L.rRimInner, L.potBackZ]
        ], 28);
        const openRimMesh = markNamedPart(makeMesh('banjo_open_rim', openRimGeo, matWood));
        openRimMesh.rotation.x = Math.PI * 0.5;
        banjoGroup.add(openRimMesh);
        openRimGeo.dispose();

        const toneRingGeo = makeLatheProfile([
            [L.rRimInner - 0.003 * S, L.potBackZ - 0.003 * S],
            [L.rPot - 0.003 * S, L.potBackZ - 0.003 * S],
            [L.rPot - 0.003 * S, L.potBackZ + 0.006 * S],
            [L.rRimInner - 0.003 * S, L.potBackZ + 0.006 * S],
            [L.rRimInner - 0.003 * S, L.potBackZ - 0.003 * S]
        ], 24);
        const toneRing = makeMesh('banjo_rear_tone_cap', toneRingGeo, matBrass);
        toneRing.rotation.x = Math.PI * 0.5;
        banjoGroup.add(toneRing);
        toneRingGeo.dispose();

        const dowelStick = markNamedPart(makeMesh('banjo_dowel_stick', makeRoundedBox(0.022 * S, L.rRimInner * 2.04, 0.018 * S, 0.004 * S, 1, 2.5), matWood));
        dowelStick.position.set(0, 0, -0.010 * S);
        const coordRod = makeStrutBetween('banjo_coord_rod', [0, -L.rRimInner - 0.008 * S, -0.026 * S], [0, L.rRimInner + 0.008 * S, -0.026 * S], 0.0045 * S, matBrass, { parent: banjoGroup });
        const braceBar = makeStrutBetween('banjo_dowel_brace', [-L.rRimInner - 0.005 * S, 0, -0.018 * S], [L.rRimInner + 0.005 * S, 0, -0.018 * S], 0.004 * S, matBrass, { parent: banjoGroup });
        banjoGroup.add(dowelStick);
        void coordRod; void braceBar;
    }

    // 12 Brass Tension Brackets (J-Hooks & Hex Nuts)
    const hookCount = 12;
    const nutGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0065 * S, 0.022 * S], [0, 0.022 * S]], 6);
    for (let i = 0; i < hookCount; i++) {
        const deg = (i * 360) / hookCount + 15;
        const rad = (deg * Math.PI) / 180;
        const rHook = L.rPot + 0.011 * S;
        const hx = Math.cos(rad) * rHook;
        const hy = Math.sin(rad) * rHook;
        makeStrutBetween(`banjo_jhook_${i}`, [hx, hy, L.potBackZ + 0.012 * S], [hx, hy, L.potFrontZ + 0.006 * S], 0.0028 * S, matBrass, { parent: banjoGroup, radialSeg: 6 });
        const nut = makeMesh(`banjo_hook_nut_${i}`, cloneGeoSafe(nutGeo), matBrass);
        nut.position.set(hx, hy, L.potBackZ + 0.010 * S);
        nut.rotation.x = Math.PI * 0.5;
        banjoGroup.add(nut);
    }
    nutGeo.dispose();

    // Sculpted Brass Armrest (Asymmetric Hero Accent on Lower-Right Strumming Side)
    const armPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = (-16 - t * 56) * (Math.PI / 180);
        const rArm = L.rPot + 0.006 * S;
        armPts.push([Math.cos(ang) * rArm, Math.sin(ang) * rArm, L.potFrontZ + 0.013 * S]);
    }
    const armrest = markNamedPart(makeMesh('banjo_armrest', bakeConvexEdgeHighlight(makeTaperedTube(armPts, 0.013 * S, 12, 8, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 0, 1] })), matBrass));
    banjoGroup.add(armrest);

    // Acoustic Pickup Output Jack + Localized Night Status LED (Lower-Left Rim)
    const jackAng = (-135 * Math.PI) / 180;
    const jackPos = [Math.cos(jackAng) * (L.rPot + 0.008 * S), Math.sin(jackAng) * (L.rPot + 0.008 * S), 0.006 * S];
    const jackPlate = makeMesh('banjo_pickup_jack', makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    jackPlate.position.set(jackPos[0], jackPos[1], jackPos[2]);
    jackPlate.rotation.z = jackAng + Math.PI * 0.5;
    const jackLed = makeMesh('banjo_pickup_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    jackLed.position.set(Math.cos(jackAng) * (L.rPot + 0.016 * S), Math.sin(jackAng) * (L.rPot + 0.016 * S), 0.010 * S);
    banjoGroup.add(jackPlate, jackLed);

    // 3-Footed Maple & Ebony Bridge + Brass Clamshell Tailpiece
    const bridgeY = -L.rPot * 0.28;
    const bridgeH = 0.018 * S;
    const bridgeBase = markNamedPart(makeMesh('banjo_bridge', makeRoundedBox(0.064 * S, 0.010 * S, bridgeH, 0.003 * S, 1, 2.4), matWood));
    bridgeBase.position.set(0, bridgeY, L.potFrontZ + bridgeH * 0.5 - 0.002 * S);
    const bridgeCap = makeMesh('banjo_bridge_cap', makeRoundedBox(0.062 * S, 0.006 * S, 0.004 * S, 0.0015 * S, 1, 2.4), matFretboard);
    bridgeCap.position.set(0, bridgeY, L.potFrontZ + bridgeH + 0.001 * S);
    banjoGroup.add(bridgeBase, bridgeCap);

    const tailPts = [
        [-0.018 * S, 0], [0.018 * S, 0],
        [0.022 * S, 0.048 * S], [0.012 * S, 0.068 * S],
        [-0.012 * S, 0.068 * S], [-0.022 * S, 0.048 * S]
    ];
    const tailpiece = markNamedPart(makeMesh('banjo_tailpiece', bakeConvexEdgeHighlight(makeBeveledExtrude(tailPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matBrass));
    tailpiece.position.set(0, -L.rPot - 0.004 * S, L.potFrontZ + 0.012 * S);
    const tailBracket = makeStrutBetween('banjo_tail_bracket', [0, -L.rPot - 0.004 * S, L.potBackZ + 0.018 * S], [0, -L.rPot - 0.004 * S, L.potFrontZ + 0.014 * S], 0.006 * S, matBrass, { parent: banjoGroup });
    banjoGroup.add(tailpiece);
    void tailBracket;

    // ---- 2. Sculpted Neck, Fretboard, 5th-String Drone Peg & Headstock ----
    const neckStartY = L.rPot - 0.016 * S;
    const neckEndY = L.rPot + L.neckLen;
    const neckGeo = makeLoftSurface(
        [[0, neckStartY, 0.018 * S], [0, neckEndY, 0.022 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: L.neckThick, scaleY: L.neckBaseW * 0.55 },
            { t: 1, profile: 'd_trim', scaleX: L.neckThick * 0.78, scaleY: L.neckNutW * 0.55 }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('banjo_neck', neckGeo, matWood));
    const neckHeel = markNamedPart(makeMesh('banjo_neck_heel', makeRoundedBox(L.neckBaseW * 1.12, 0.056 * S, 0.062 * S, 0.012 * S, 2, 2.4), matWood));
    neckHeel.position.set(0, L.rPot + 0.006 * S, -0.004 * S);
    banjoGroup.add(neckMesh, neckHeel);

    const fbThick = 0.009 * S;
    const fbZ = 0.032 * S;
    const fbGeo = makeRoundedBox(L.neckBaseW * 1.04, L.neckLen + 0.024 * S, fbThick, 0.0025 * S, { segments: 1, smoothness: 2.5, taper: 0.74, taperAnchor: 'bottom' });
    const fretboard = markNamedPart(makeMesh('banjo_fretboard', fbGeo, matFretboard));
    fretboard.position.set(0, neckStartY + (L.neckLen + 0.024 * S) * 0.5, fbZ);
    banjoGroup.add(fretboard);

    // Frets & Mother-of-Pearl Position Inlays
    const fretCount = 12;
    for (let i = 1; i <= fretCount; i++) {
        const u = i / (fretCount + 1);
        const fy = neckStartY + u * L.neckLen;
        const fw = (L.neckBaseW * (1 - u) + L.neckNutW * u) * 1.02;
        const fret = makeMesh(`banjo_fret_${i}`, makeRoundedBox(fw, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.5), matBrass);
        fret.position.set(0, fy, fbZ + fbThick * 0.5 + 0.001 * S);
        banjoGroup.add(fret);
    }
    const inlayFracs = [0.22, 0.38, 0.54, 0.72, 0.86];
    for (const [idx, u] of inlayFracs.entries()) {
        const iy = neckStartY + u * L.neckLen;
        const inlay = makeMesh(`banjo_inlay_${idx}`, makeRoundedBox(0.009 * S, 0.009 * S, 0.0025 * S, 0.002 * S, 1, 2.5), matInlay);
        inlay.position.set(0, iy, fbZ + fbThick * 0.5 + 0.0012 * S);
        inlay.rotation.z = Math.PI * 0.25;
        banjoGroup.add(inlay);
    }

    const nutMesh = markNamedPart(makeMesh('banjo_nut', makeRoundedBox(L.neckNutW * 1.04, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matInlay));
    nutMesh.position.set(0, neckEndY, fbZ + fbThick * 0.5 + 0.003 * S);
    banjoGroup.add(nutMesh);

    // 5th-String Side Drone Peg (Iconic Banjo Silhouette Signature on +X)
    const fifthY = neckStartY + L.neckLen * 0.65;
    const fifthX = (L.neckBaseW * 0.35 + L.neckNutW * 0.65) * 0.5;
    const fifthStem = makeStrutBetween('banjo_fifth_peg_stem', [fifthX - 0.005 * S, fifthY, 0.024 * S], [fifthX + 0.024 * S, fifthY, 0.024 * S], 0.004 * S, matBrass, { parent: banjoGroup });
    const fifthBtn = markNamedPart(makeMesh('banjo_fifth_peg_btn', makeRoundedBox(0.010 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matInlay));
    fifthBtn.position.set(fifthX + 0.026 * S, fifthY, 0.024 * S);
    banjoGroup.add(fifthBtn);
    void fifthStem;

    // Fiddle-Cut Headstock + 4 Planetary Tuners
    const headstockGroup = makeGroup('banjo_headstock_group');
    headstockGroup.position.set(0, neckEndY - 0.004 * S, 0.024 * S);
    headstockGroup.rotation.set(-0.14, 0, 0);
    banjoGroup.add(headstockGroup);

    const hsW = 0.036 * S;
    const hsPts = [
        [-L.neckNutW * 0.48, 0], [L.neckNutW * 0.48, 0],
        [hsW * 1.08, L.headLen * 0.24], [hsW * 0.90, L.headLen * 0.54],
        [hsW * 1.15, L.headLen * 0.84], [hsW * 0.45, L.headLen],
        [0, L.headLen * 0.93], [-hsW * 0.45, L.headLen],
        [-hsW * 1.15, L.headLen * 0.84], [-hsW * 0.90, L.headLen * 0.54],
        [-hsW * 1.08, L.headLen * 0.24]
    ];
    const headstockMesh = markNamedPart(makeMesh('banjo_headstock', bakeConvexEdgeHighlight(makeBeveledExtrude(hsPts, 0.017 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matWood));
    const hsVeneer = makeMesh('banjo_headstock_veneer', makeBeveledExtrude(hsPts, 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }), matFretboard);
    hsVeneer.position.set(0, 0, 0.009 * S);
    const hsCrest = makeMesh('banjo_headstock_crest', makeRoundedBox(0.016 * S, 0.024 * S, 0.003 * S, 0.004 * S, 1, 2.4), matInlay);
    hsCrest.position.set(0, L.headLen * 0.54, 0.013 * S);
    headstockGroup.add(headstockMesh, hsVeneer, hsCrest);

    const tunerCoords = [
        [-hsW * 0.72, L.headLen * 0.30],
        [-hsW * 0.72, L.headLen * 0.72],
        [hsW * 0.72, L.headLen * 0.72],
        [hsW * 0.72, L.headLen * 0.30]
    ];
    const capstanGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.005 * S, 0.014 * S], [0.0038 * S, 0.024 * S], [0, 0.024 * S]], 8);
    for (const [idx, [tx, ty]] of tunerCoords.entries()) {
        const capstan = makeMesh(`banjo_capstan_${idx}`, cloneGeoSafe(capstanGeo), matBrass);
        capstan.position.set(tx, ty, 0.004 * S);
        capstan.rotation.x = Math.PI * 0.5;
        const rearGear = makeMesh(`banjo_tuner_housing_${idx}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
        rearGear.position.set(tx, ty, -0.014 * S);
        const btn = makeMesh(`banjo_tuner_btn_${idx}`, makeRoundedBox(0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matInlay);
        btn.position.set(tx, ty, -0.026 * S);
        headstockGroup.add(capstan, rearGear, btn);
    }
    capstanGeo.dispose();

    // Optional Clip-On Chromatic Tuner on Headstock
    if (hasClipTuner) {
        const tunerGroup = makeGroup('banjo_clip_tuner_group');
        tunerGroup.position.set(-hsW * 1.28, L.headLen * 0.88, 0.008 * S);
        tunerGroup.rotation.set(0.06, 0.14, 0.12);
        headstockGroup.add(tunerGroup);

        const clampJaw = makeMesh('tuner_clamp_jaw', makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5), matRubber);
        clampJaw.position.set(0.012 * S, -0.006 * S, -0.004 * S);
        const swivelArm = makeStrutBetween('tuner_swivel_arm', [0.006 * S, -0.004 * S, 0.002 * S], [-0.012 * S, 0.018 * S, 0.008 * S], 0.0045 * S, matStand, { parent: tunerGroup });
        const tunerW = 0.048 * S, tunerH = 0.036 * S, tunerD = 0.014 * S;
        const tunerBody = markNamedPart(makeMesh('tuner_display_body', bakeConvexEdgeHighlight(makeRoundedBox(tunerW, tunerH, tunerD, 0.006 * S, 2, 2.5)), matStand));
        tunerBody.position.set(-0.018 * S, 0.026 * S, 0.010 * S);
        const tunerLedStrip = makeMesh('tuner_led_strip', makeRoundedBox(tunerW * 0.65, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.5), matGlow, false);
        tunerLedStrip.position.set(-0.018 * S, 0.026 * S + tunerH * 0.5 + 0.001 * S, 0.010 * S);
        tunerGroup.add(clampJaw, tunerBody, tunerLedStrip);
        void swivelArm;

        mountSurfaceDecal('tuner_screen_decal', tunerBody, decalTuner, [tunerW * 0.80, tunerH * 0.72], {
            face: '+z', shape: 'rect', surfaceOffset: 0.003, parent: tunerGroup
        });
    }

    // 5 Taut Steel Strings (Tailpiece -> Bridge -> Nut/5th-Peg)
    const strZBridge = L.potFrontZ + bridgeH + 0.004 * S;
    const strZNut = fbZ + fbThick * 0.5 + 0.007 * S;
    const strZTail = L.potFrontZ + 0.016 * S;
    const tailY = -L.rPot + 0.048 * S;
    const rString = 0.0016 * S;
    for (let s = 0; s < 5; s++) {
        const frac = (s - 2) / 2;
        const bx = frac * 0.024 * S;
        const tx = frac * 0.014 * S;
        makeStrutBetween(`banjo_str_lower_${s}`, [tx, tailY, strZTail], [bx, bridgeY, strZBridge], rString, matStrings, { parent: banjoGroup, radialSeg: 5, shadow: false });
        if (s === 4) {
            makeStrutBetween('banjo_str_fifth', [bx, bridgeY, strZBridge], [fifthX + 0.004 * S, fifthY, strZNut], rString, matStrings, { parent: banjoGroup, radialSeg: 5, shadow: false });
        } else {
            const nx = ((s - 1.5) / 1.5) * (L.neckNutW * 0.38);
            makeStrutBetween(`banjo_str_upper_${s}`, [bx, bridgeY, strZBridge], [nx, neckEndY, strZNut], rString, matStrings, { parent: banjoGroup, radialSeg: 5, shadow: false });
        }
    }

    // ---- 3. A-Frame Stage Instrument Stand (3-Point Physical Contact) ----
    const standGroup = makeGroup('banjo_stand_group');
    animGroup.add(standGroup);

    const standTopY = L.cradleY + L.rPot * 0.72;
    const standTopZ = -0.14 * S;
    const footFrontZ = 0.16 * S;
    const footBackZ = -0.24 * S;
    const halfSW = L.standW * 0.5;
    const footCapGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.024 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * halfSW;
        const topX = sgn * 0.055 * S;
        makeStrutBetween(`stand_front_leg_${tag}`, [sx, 0.014 * S, footFrontZ], [topX, standTopY, standTopZ], L.rStandTube, matStand, { parent: standGroup });
        makeStrutBetween(`stand_rear_leg_${tag}`, [sx, 0.014 * S, footBackZ], [topX, standTopY, standTopZ], L.rStandTube, matStand, { parent: standGroup });
        makeStrutBetween(`stand_side_brace_${tag}`, [sx * 0.88, 0.11 * S, footFrontZ * 0.75], [sx * 0.88, 0.11 * S, footBackZ * 0.75], L.rStandTube * 0.78, matStand, { parent: standGroup });

        const capF = makeMesh(`stand_foot_f_${tag}`, cloneGeoSafe(footCapGeo), matRubber);
        capF.position.set(sx, 0, footFrontZ);
        const capB = makeMesh(`stand_foot_b_${tag}`, cloneGeoSafe(footCapGeo), matRubber);
        capB.position.set(sx, 0, footBackZ);
        standGroup.add(capF, capB);

        // Lower Cradle Arm cupping the Round Banjo Pot
        const cradleX = sgn * (L.rPot * 0.52);
        const cradleArmY = L.cradleY - L.rPot * 0.84;
        const legAttachY = cradleArmY + 0.01 * S;
        const legAttachZ = footFrontZ + (standTopZ - footFrontZ) * (legAttachY / standTopY);
        const legAttachX = sx + (topX - sx) * (legAttachY / standTopY);
        makeStrutBetween(`stand_cradle_arm_${tag}`, [legAttachX, legAttachY, legAttachZ], [cradleX, cradleArmY, 0.115 * S], 0.012 * S, matRubber, { parent: standGroup });
        makeStrutBetween(`stand_cradle_lip_${tag}`, [cradleX, cradleArmY, 0.112 * S], [cradleX, cradleArmY + 0.042 * S, 0.132 * S], 0.011 * S, matRubber, { parent: standGroup });
    }
    footCapGeo.dispose();

    const rearCrossbar = makeStrutBetween('stand_rear_crossbar', [-halfSW * 0.86, 0.14 * S, footBackZ * 0.72], [halfSW * 0.86, 0.14 * S, footBackZ * 0.72], L.rStandTube * 0.82, matStand, { parent: standGroup });
    const topYokeBar = markNamedPart(makeMesh('stand_top_yoke', makeRoundedBox(0.14 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.4), matRubber));
    topYokeBar.position.set(0, standTopY, standTopZ + 0.012 * S);
    const backPad = makeMesh('stand_back_pad', makeRoundedBox(0.082 * S, 0.072 * S, 0.034 * S, 0.012 * S, 2, 2.4), matRubber);
    backPad.position.set(0, L.cradleY + L.rPot * 0.25, -0.072 * S);
    const backSpine = makeStrutBetween('stand_back_spine', [0, 0.14 * S, footBackZ * 0.72], [0, standTopY, standTopZ], L.rStandTube * 0.90, matStand, { parent: standGroup });
    const padStrut = makeStrutBetween('stand_pad_strut', [0, L.cradleY + L.rPot * 0.25, standTopZ + 0.03 * S], [0, L.cradleY + L.rPot * 0.25, -0.068 * S], L.rStandTube * 0.80, matStand, { parent: standGroup });
    standGroup.add(topYokeBar, backPad);
    void rearCrossbar; void backSpine; void padStrut;

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, 0.32 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('grip', banjoGroup, [0, neckStartY + L.neckLen * 0.45, 0.018 * S], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(banjoGroup, { name: 'col_banjo_instrument', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_banjo_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}