// Asset: translucent_jellyfish_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Translucent bioluminescent jellyfish buckler/aegis shield with scalloped rim, glowing internal core, rear strap harness, and skinned tentacles.

export const meta = {
    id: 'translucent_jellyfish_shield',
    name: 'Translucent Jellyfish Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'bioluminescent_core', 'translucent_dome'],
    sceneTags: ['shield', 'aegis', 'jellyfish', 'underwater', 'bioluminescent', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'moon_jelly', options: ['moon_jelly', 'abyssal_magenta', 'solar_manowar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        bellDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.11, max: 0.22, step: 0.03 },
        hasTentacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moon Jelly Aegis', values: { species: 'moon_jelly', accentColor: '', shieldRadius: 0.36, bellDepth: 0.16, hasTentacles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Buckler', values: { species: 'moon_jelly', accentColor: '', shieldRadius: 0.28, bellDepth: 0.11, hasTentacles: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Solar Man-o-War Greatshield', values: { species: 'solar_manowar', accentColor: '', shieldRadius: 0.44, bellDepth: 0.22, hasTentacles: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume Guard', values: { species: 'abyssal_magenta', accentColor: '#00E5FF', shieldRadius: 0.36, bellDepth: 0.19, hasTentacles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pelagic Coral Buckler', values: { species: 'abyssal_magenta', accentColor: '#FF9E2C', shieldRadius: 0.40, bellDepth: 0.14, hasTentacles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_coral_trident', 'deepsea_diver_knight', 'bioluminescent_jellyfish_lantern', 'nautilus_shell_pauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['moon_jelly', 'abyssal_magenta', 'solar_manowar'], 'moon_jelly');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.28, 0.44, 0.36);
    const bellDepth = clamp(options.bellDepth, 0.11, 0.22, 0.16);
    const hasTentacles = options.hasTentacles !== undefined ? Boolean(options.hasTentacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ species, accentColor, shieldRadius, bellDepth, hasTentacles, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: species === 'solar_manowar' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        moon_jelly: {
            bell: '#8CEEFF', innerBowl: '#21425A', canal: '#58C4E8', rim: '#C2D8E6',
            frame: '#2B3B4E', leather: '#6E4C36', tentacle: '#9BE4FF', glow: '#00E5FF'
        },
        abyssal_magenta: {
            bell: '#FF8AD4', innerBowl: '#341D44', canal: '#E668B8', rim: '#D4A24C',
            frame: '#28233C', leather: '#593748', tentacle: '#FFA8DE', glow: '#FF3B6B'
        },
        solar_manowar: {
            bell: '#FFD685', innerBowl: '#264446', canal: '#F2A94C', rim: '#CFA052',
            frame: '#2A3A3E', leather: '#6A4226', tentacle: '#FFE09E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[species] || PALETTES.moon_jelly;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rShield: shieldRadius * S,
        rRimInner: shieldRadius * 0.77 * S,
        rBell: shieldRadius * 0.89 * S,
        rDish: shieldRadius * 0.83 * S,
        rCore: shieldRadius * 0.17 * S,
        rGrip: 0.021 * S,
        gripLen: 0.19 * S,
        dishBackZ: 0.064 * S,
        dishThick: 0.032 * S,
        dishFrontZ: 0.096 * S,
        bezelDepth: 0.038 * S,
        bellDepth: bellDepth * S,
        bellApexZ: (0.096 + bellDepth) * S,
        coreZ: (0.096 + bellDepth * 0.42) * S,
        ringZ: (0.096 + bellDepth * 0.34) * S,
        lobeCount: 10,
        hasTentacles
    });

    const matBell = makeMat('mat_shield_bell', 'glass_clear', {
        color: pal.bell, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', clearcoat: 0.85, clearcoatRoughness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matInnerBowl = makeMat('mat_shield_inner_bowl', 'primary_surface', {
        color: pal.innerBowl, roughness: 0.24, metalness: 0.18, clearcoat: 0.45, clearcoatRoughness: 0.22
    });
    const matCanal = makeMat('mat_shield_canal', 'organic_skin', {
        color: pal.canal, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTentacle = makeMat('mat_shield_tentacle', 'organic_skin', {
        color: pal.tentacle, roughness: 0.38, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.moon_jelly;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_bell) {
            matByName.mat_shield_bell.color.set(p.bell);
            setDayEmissive(matByName.mat_shield_bell, g, 0.08);
            setNightEmissive(matByName.mat_shield_bell, g, 0.28);
        }
        if (matByName.mat_shield_inner_bowl) matByName.mat_shield_inner_bowl.color.set(p.innerBowl);
        if (matByName.mat_shield_canal) {
            matByName.mat_shield_canal.color.set(p.canal);
            setDayEmissive(matByName.mat_shield_canal, g, 0.14);
            setNightEmissive(matByName.mat_shield_canal, g, 0.55);
        }
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_tentacle) {
            matByName.mat_shield_tentacle.color.set(p.tentacle);
            setDayEmissive(matByName.mat_shield_tentacle, g, 0.10);
            setNightEmissive(matByName.mat_shield_tentacle, g, 0.48);
        }
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(g);
            setDayEmissive(matByName.mat_shield_core, g, 0.35);
            setNightEmissive(matByName.mat_shield_core, g, 1.45);
        }
    });

    // Layer 1: Rear ergonomic grip at [0, 0, 0] + stanchions + forearm cushion + leather straps
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matRim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    for (const sy of [-1, 1]) {
        const stanchionGeo = makeTaperedTube([
            [0, sy * (L.gripLen * 0.46), 0],
            [0, sy * (L.gripLen * 0.58), L.dishBackZ * 0.56],
            [0, sy * (L.gripLen * 0.68), L.dishBackZ + 0.018 * S]
        ], [0.017 * S, 0.015 * S, 0.020 * S], 10, 8, { profile: 'd_trim' });
        const stanchion = makeMesh(`grip_stanchion_${sy > 0 ? 'top' : 'bot'}`, stanchionGeo, matFrame);
        animGroup.add(stanchion);
        stanchionGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.4));
        const boss = makeMesh(`grip_anchor_boss_${sy > 0 ? 'top' : 'bot'}`, bossGeo, matRim);
        boss.position.set(0, sy * (L.gripLen * 0.68), L.dishBackZ + 0.004 * S);
        animGroup.add(boss);
        bossGeo.dispose();
    }

    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.48, 0.002 * S],
        [L.rDish * 0.86, 0.008 * S],
        [L.rDish, 0.018 * S],
        [L.rDish * 0.96, L.dishThick],
        [0, L.dishThick]
    ], 28);
    const dishMesh = markNamedPart(makeMesh('shield_rear_dish', dishGeo, matFrame));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishMesh.position.set(0, 0, L.dishBackZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 0.72, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4));
        const rib = makeMesh(`rear_buttress_rib_${i}`, ribGeo, matRim);
        rib.position.set(Math.cos(ang) * L.rDish * 0.42, Math.sin(ang) * L.rDish * 0.42, L.dishBackZ + 0.002 * S);
        rib.rotation.z = ang;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const padX = -L.rDish * 0.44;
    const padGeo = makeRoundedBox(0.095 * S, 0.185 * S, 0.026 * S, 0.011 * S, 2, 2.35);
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matLeather));
    armPad.position.set(padX, 0, L.dishBackZ - 0.006 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const strapY = sy * 0.068 * S;
        const strapGeo = makeTaperedTube([
            [padX - 0.036 * S, strapY, L.dishBackZ + 0.012 * S],
            [padX - 0.048 * S, strapY, L.dishBackZ - 0.046 * S],
            [padX, strapY, L.dishBackZ - 0.088 * S],
            [padX + 0.048 * S, strapY, L.dishBackZ - 0.046 * S],
            [padX + 0.036 * S, strapY, L.dishBackZ + 0.012 * S]
        ], 0.015 * S, 16, 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] });
        const strap = makeMesh(`forearm_strap_${idx}`, strapGeo, matLeather);
        animGroup.add(strap);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.5));
        const buckle = makeMesh(`forearm_buckle_${idx}`, buckleGeo, matRim);
        buckle.position.set(padX - 0.038 * S, strapY, L.dishBackZ - 0.052 * S);
        buckle.rotation.y = 0.55;
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    const rearSealMat = makeCanvasDecal('mat_shield_rear_seal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let k = 0; k < 4; k++) {
            const a = k * Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14, w * 0.12, 0, Math.PI * 2);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.26 });
    mountSurfaceDecal('shield_rear_seal_decal', armPad, rearSealMat, [0.068 * S, 0.068 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 2: Scalloped jellyfish outer bezel + pearl rivets + asymmetric coral crown crest
    const outerPts = [];
    const holePts = [];
    const bezelSegs = L.lobeCount * 6;
    for (let i = 0; i < bezelSegs; i++) {
        const theta = (i / bezelSegs) * Math.PI * 2;
        const scallop = 1.0 + 0.055 * Math.cos(theta * L.lobeCount);
        outerPts.push([Math.cos(theta) * L.rShield * scallop, Math.sin(theta) * L.rShield * scallop]);
    }
    for (let i = bezelSegs - 1; i >= 0; i--) {
        const theta = (i / bezelSegs) * Math.PI * 2;
        holePts.push([Math.cos(theta) * L.rRimInner, Math.sin(theta) * L.rRimInner]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bezelDepth, 0.011 * S, {
        axis: 'z', bevelSegments: 2, holes: [holePts]
    }), 0.14);
    const bezelMesh = markNamedPart(makeMesh('shield_scalloped_bezel', bezelGeo, matRim));
    bezelMesh.position.set(0, 0, L.dishFrontZ + 0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < L.lobeCount; i++) {
        const theta = (i / L.lobeCount) * Math.PI * 2;
        const rStud = L.rShield * 0.915;
        const stud = makeMesh(`bezel_pearl_stud_${i}`, studGeo, i % 2 === 0 ? matCore : matRim, false);
        stud.position.set(Math.cos(theta) * rStud, Math.sin(theta) * rStud, L.dishFrontZ + L.bezelDepth * 0.5 + 0.006 * S);
        stud.scale.set(1, 1, 0.65);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Asymmetric coral fin crest along upper-left rim
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, 0],
        [-0.055 * S, 0.058 * S],
        [-0.012 * S, 0.028 * S],
        [0.022 * S, 0.072 * S],
        [0.068 * S, 0.038 * S],
        [0.088 * S, 0]
    ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const coralCrest = markNamedPart(makeMesh('shield_coral_crest', crestGeo, matRim));
    const crestAng = 2.08;
    coralCrest.position.set(Math.cos(crestAng) * (L.rShield * 0.96), Math.sin(crestAng) * (L.rShield * 0.96), L.dishFrontZ + 0.008 * S);
    coralCrest.rotation.z = crestAng - Math.PI * 0.5;
    animGroup.add(coralCrest);
    crestGeo.dispose();

    // Layer 3: Inner opaque glossy nucleus bowl + bioluminescent mandala decal + radial canals + energy core pivot
    const innerBowlGeo = makeLatheProfile([
        [0, 0],
        [L.rRimInner * 0.42, 0.016 * S],
        [L.rRimInner * 0.78, 0.026 * S],
        [L.rRimInner * 1.03, 0.012 * S],
        [L.rRimInner * 1.03, -0.008 * S],
        [0, -0.008 * S]
    ], 28);
    const innerBowl = markNamedPart(makeMesh('shield_inner_bowl', innerBowlGeo, matInnerBowl));
    innerBowl.rotation.x = Math.PI * 0.5;
    innerBowl.position.set(0, 0, L.dishFrontZ - 0.002 * S);
    animGroup.add(innerBowl);
    innerBowlGeo.dispose();

    const mandalaMat = makeCanvasDecal('mat_shield_mandala', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.canal;
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = ((i + 0.5) / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30, 8, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('shield_mandala_decal', innerBowl, mandalaMat, [L.rRimInner * 1.48, L.rRimInner * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const canalCount = 8;
    for (let i = 0; i < canalCount; i++) {
        const theta = (i / canalCount) * Math.PI * 2;
        const cX = Math.cos(theta);
        const cY = Math.sin(theta);
        const canalGeo = makeTaperedTube([
            [cX * L.rCore * 0.55, cY * L.rCore * 0.55, L.coreZ - 0.008 * S],
            [cX * L.rRimInner * 0.55, cY * L.rRimInner * 0.55, L.dishFrontZ + L.bellDepth * 0.62],
            [cX * L.rRimInner * 0.96, cY * L.rRimInner * 0.96, L.dishFrontZ + 0.022 * S]
        ], [0.011 * S, 0.014 * S, 0.009 * S], 10, 6, { profile: 'round' });
        const canal = makeMesh(`shield_radial_canal_${i}`, canalGeo, matCanal, false);
        animGroup.add(canal);
        canalGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)));
    corePivot.add(makeMesh('jelly_nucleus_gem', nucleusGeo, matCore, false));
    nucleusGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const gonadGeo = makeSmoothBlob(L.rCore * 0.52, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.72, amp: 0.06, seed: 11 + i });
        const gonad = makeMesh(`jelly_gonad_lobe_${i}`, gonadGeo, matCore, false);
        gonad.position.set(Math.cos(a) * L.rCore * 0.85, Math.sin(a) * L.rCore * 0.85, -0.004 * S);
        gonad.rotation.z = a;
        corePivot.add(gonad);
        gonadGeo.dispose();
    }

    if (roleProfile.enableEnergyCore) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0, L.ringZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRimInner * 0.52, 0.007 * S, 6, 24);
        ringPivot.add(makeMesh('jelly_bio_halo_ring', ringGeo, matCore, false));
        ringGeo.dispose();
    }

    // Layer 4: Translucent Jellyfish Bell Dome (+Z outer FrontSide glass_clear)
    const bellGeo = makeLatheProfile([
        [0, 0],
        [L.rBell * 0.96, 0.004 * S],
        [L.rBell, L.bellDepth * 0.18],
        [L.rBell * 0.94, L.bellDepth * 0.44],
        [L.rBell * 0.76, L.bellDepth * 0.72],
        [L.rBell * 0.44, L.bellDepth * 0.92],
        [0, L.bellDepth]
    ], 32);
    const bellMesh = markNamedPart(makeMesh('shield_translucent_bell', bellGeo, matBell, false));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(0, 0, L.dishFrontZ + 0.006 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // Layer 5: Optional trailing skinned jellyfish tentacles along the lower rim
    if (L.hasTentacles) {
        const tentacleSpecs = [
            { name: 'tassel', x: 0, y: -L.rShield * 0.91, len: 0.152 * S, swayX: 0.016 * S, prefix: 'tassel' },
            { name: 'tentacle_l', x: L.rShield * 0.34, y: -L.rShield * 0.84, len: 0.135 * S, swayX: 0.022 * S, prefix: 'tentacle_l' },
            { name: 'tentacle_r', x: -L.rShield * 0.34, y: -L.rShield * 0.84, len: 0.135 * S, swayX: -0.022 * S, prefix: 'tentacle_r' }
        ];
        const collarGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);
        for (const tSpec of tentacleSpecs) {
            const collar = makeMesh(`shield_${tSpec.name}_collar`, collarGeo, matRim);
            collar.position.set(tSpec.x, tSpec.y, L.dishFrontZ + 0.006 * S);
            collar.rotation.x = Math.PI * 0.5;
            animGroup.add(collar);

            const tPivot = markNamedPart(makeBonePivot(`${tSpec.name}_pivot`, animGroup, [tSpec.x, tSpec.y, L.dishFrontZ + 0.006 * S], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-40, 40], z: [-40, 40] }
            }));
            const tRig = makeSkinnedTube(`shield_${tSpec.name}_ribbon`, [
                [0, 0.008 * S, 0],
                [tSpec.swayX * 0.65, -tSpec.len * 0.45, 0.012 * S],
                [-tSpec.swayX * 0.45, -tSpec.len * 0.78, -0.008 * S],
                [tSpec.swayX * 0.35, -tSpec.len, 0.006 * S]
            ], [0.016 * S, 0.021 * S, 0.014 * S, 0.006 * S], matTentacle, {
                boneCount: 3, bonePrefix: tSpec.prefix, parent: tPivot, profile: 'ribbon', aspect: 0.28
            });
            for (const b of tRig.bones) {
                registerJoint(b, {
                    role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                    limitsDeg: { x: [-35, 35], z: [-35, 35] }
                });
            }
        }
        collarGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bellApexZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}