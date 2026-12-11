// Asset: curved_brass_saxophone | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted J-curved brass saxophone with hollow flared bell, mother-of-pearl key stacks, S-crook mouthpiece, and stage stand.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'curved_brass_saxophone',
    name: 'Curved Brass Saxophone',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'brass_wind'],
    sceneTags: ['saxophone', 'brass', 'jazz', 'music', 'instrument', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_gold', options: ['vintage_gold', 'midnight_nickel', 'rose_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        saxSize: { type: 'select', group: 'proportion', default: 'alto', options: ['soprano_curved', 'alto', 'tenor'] },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasBellMute: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Gold Alto on Stand',
            values: { colorway: 'vintage_gold', accentColor: '', saxSize: 'alto', hasStageStand: true, hasBellMute: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Curved Soprano Cradle',
            values: { colorway: 'rose_copper', accentColor: '', saxSize: 'soprano_curved', hasStageStand: false, hasBellMute: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tenor Stage Rig',
            values: { colorway: 'vintage_gold', accentColor: '', saxSize: 'tenor', hasStageStand: true, hasBellMute: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Jazz Club',
            values: { colorway: 'midnight_nickel', accentColor: '#FF9E2C', saxSize: 'alto', hasStageStand: true, hasBellMute: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Copper Tenor Cradle',
            values: { colorway: 'rose_copper', accentColor: '#00E5FF', saxSize: 'tenor', hasStageStand: false, hasBellMute: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stage_grand_piano', 'vintage_tube_amplifier', 'brass_music_stand', 'jazz_drum_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_gold', 'midnight_nickel', 'rose_copper'], 'vintage_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const saxSize = pick(options.saxSize, ['soprano_curved', 'alto', 'tenor'], 'alto');
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasBellMute = Boolean(options.hasBellMute);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, saxSize, hasStageStand, hasBellMute, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_gold: {
            brass: '#E2B24E', trim: '#C69236', inner: '#5D3E16', pearl: '#F8F2E4',
            ebonite: '#1E2128', cork: '#C89B65', frame: '#282D35', velvet: '#8C2332',
            wood: '#6E4726', glow: '#FF9E2C', plaqueBg: '#231912', plaqueFg: '#F3C969'
        },
        midnight_nickel: {
            brass: '#4E5664', trim: '#D4A24C', inner: '#1F242D', pearl: '#EEF4FA',
            ebonite: '#181A20', cork: '#BA8D5A', frame: '#1F232B', velvet: '#274C77',
            wood: '#3A3E48', glow: '#00E5FF', plaqueBg: '#161A22', plaqueFg: '#E2C378'
        },
        rose_copper: {
            brass: '#D88260', trim: '#E5B96F', inner: '#572C1E', pearl: '#FFF5EB',
            ebonite: '#211D22', cork: '#CFA06B', frame: '#2D292C', velvet: '#3B6E5C',
            wood: '#7A4E2D', glow: '#FFAE42', plaqueBg: '#261815', plaqueFg: '#F2B880'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const SIZE_FACTORS = {
        soprano_curved: { mul: 0.78, bodyRatio: 0.90, bellRatio: 0.88 },
        alto: { mul: 1.00, bodyRatio: 1.00, bellRatio: 1.00 },
        tenor: { mul: 1.18, bodyRatio: 1.08, bellRatio: 1.08 }
    };
    const sz = SIZE_FACTORS[saxSize] || SIZE_FACTORS.alto;
    const M = S * sz.mul;

    const L = strictLayout({
        S, M,
        hasStageStand, hasBellMute,
        standLiftY: (hasStageStand ? 0.28 : 0.088) * M,
        rBow: 0.095 * M,
        bowCenterZ: 0.015 * M,
        bodyH: 0.44 * M * sz.bodyRatio,
        bodyLeanZ: -0.062 * M,
        bellRiseH: 0.175 * M * sz.bellRatio,
        bellForwardZ: 0.036 * M,
        bellFlareLen: 0.172 * M * sz.bellRatio,
        rNeckTop: 0.0145 * M,
        rBodyBot: 0.032 * M,
        rBowBot: 0.039 * M,
        rBellThroat: 0.046 * M,
        rBellNeck: 0.056 * M * sz.bellRatio,
        rBellMouth: 0.114 * M * sz.bellRatio,
        rHub: 0.056 * S,
        tripodSpread: 0.255 * S,
        cradleW: 0.30 * S,
        cradleH: 0.058 * S,
        cradleD: 0.34 * S
    });

    const bowCenterY = L.standLiftY + L.rBow + L.rBowBot;
    const bodyTopY = bowCenterY + L.bodyH;
    const bodyTopZ = L.bowCenterZ - L.rBow + L.bodyLeanZ;
    const bodyBotZ = L.bowCenterZ - L.rBow;
    const bellBaseZ = L.bowCenterZ + L.rBow;
    const bellTopY = bowCenterY + L.bellRiseH;
    const bellTopZ = bellBaseZ + L.bellForwardZ;

    const evalBodyAt = (u) => {
        const y = bowCenterY + u * L.bodyH;
        const z = bodyBotZ + u * L.bodyLeanZ;
        const rad = L.rBodyBot + u * (L.rNeckTop - L.rBodyBot);
        return { y, z, rad };
    };

    const matBrass = makeMat('mat_sax_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.22, metalness: 0.56,
        hdrMetalness: 0.90, clearcoat: 0.35, clearcoatRoughness: 0.16,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sax_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matInner = makeMat('mat_sax_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.54, metalness: 0.38
    });
    const matPearl = makeMat('mat_sax_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.12, metalness: 0.10, clearcoat: 0.55, clearcoatRoughness: 0.08
    });
    const matEbonite = makeMat('mat_sax_ebonite', 'secondary_trim', {
        color: pal.ebonite, roughness: 0.14, metalness: 0.08, clearcoat: 0.40
    });
    const matCork = makeMat('mat_sax_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_sax_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = pal.plaqueFg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('ROYAL JAZZ', w * 0.5, h * 0.38, w - 96);
        ctx.font = 'bold 30px sans-serif';
        const subTitle = saxSize === 'tenor' ? 'TENOR BRASS · SERIES IV' : (saxSize === 'soprano_curved' ? 'CURVED SOPRANO · SERIES II' : 'ALTO BRASS · SERIES III');
        ctx.fillText(subTitle, w * 0.5, h * 0.68, w - 104);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sax_brass) matByName.mat_sax_brass.color.set(p.brass);
        if (matByName.mat_sax_trim) matByName.mat_sax_trim.color.set(p.trim);
        if (matByName.mat_sax_inner) matByName.mat_sax_inner.color.set(p.inner);
        if (matByName.mat_sax_pearl) matByName.mat_sax_pearl.color.set(p.pearl);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.15);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    // ---- 1. Continuous Conical Body + U-Bow + Rising Bell Throat ----
    const saxPts = [];
    const saxRadii = [];
    for (let i = 0; i <= 5; i++) {
        const u = 1.0 - i / 5;
        const pt = evalBodyAt(u);
        saxPts.push([0, pt.y, pt.z]);
        saxRadii.push(pt.rad);
    }
    const bowSteps = 8;
    for (let i = 1; i <= bowSteps; i++) {
        const t = i / bowSteps;
        const ang = Math.PI + t * Math.PI;
        const z = L.bowCenterZ + Math.cos(ang) * L.rBow;
        const y = bowCenterY + Math.sin(ang) * L.rBow;
        const rad = L.rBodyBot + t * (L.rBellThroat - L.rBodyBot);
        saxPts.push([0, y, z]);
        saxRadii.push(rad);
    }
    for (let i = 1; i <= 3; i++) {
        const t = i / 3;
        saxPts.push([0, bowCenterY + t * L.bellRiseH, bellBaseZ + t * L.bellForwardZ]);
        saxRadii.push(L.rBellThroat + t * (L.rBellNeck - L.rBellThroat));
    }

    const bodyTubeGeo = makeTaperedTube(saxPts, saxRadii, {
        tubularSeg: lodSeg(38, 22), radialSeg: lodSeg(16, 10), capEnds: true
    });
    const bodyTube = markNamedPart(makeMesh('sax_body_bow_tube', bodyTubeGeo, matBrass));
    animGroup.add(bodyTube);

    // ---- 2. Hollow Sculpted Flared Brass Bell + Rolled Rim Bead ----
    const bellTiltRad = Math.atan2(L.bellForwardZ, L.bellRiseH);
    const bellFlareGeo = makeLatheProfile([
        [0, 0],
        [L.rBellNeck * 0.96, 0],
        [L.rBellNeck * 1.02, L.bellFlareLen * 0.22],
        [L.rBellNeck * 1.18, L.bellFlareLen * 0.48],
        [L.rBellNeck * 1.48, L.bellFlareLen * 0.72],
        [L.rBellMouth * 0.94, L.bellFlareLen * 0.90],
        [L.rBellMouth, L.bellFlareLen * 0.97],
        [L.rBellMouth * 0.99, L.bellFlareLen * 1.02],
        [L.rBellMouth * 0.93, L.bellFlareLen * 1.02],
        [L.rBellMouth * 0.87, L.bellFlareLen * 0.94],
        [L.rBellNeck * 1.32, L.bellFlareLen * 0.70],
        [L.rBellNeck * 0.92, L.bellFlareLen * 0.34],
        [L.rBellNeck * 0.72, L.bellFlareLen * 0.14],
        [0, L.bellFlareLen * 0.10]
    ], lodSeg(22, 14), null, 38);
    const bellMesh = markNamedPart(makeMesh('sax_flared_bell', bellFlareGeo, matBrass));
    bellMesh.position.set(0, bellTopY - Math.cos(bellTiltRad) * 0.016 * M, bellTopZ - Math.sin(bellTiltRad) * 0.016 * M);
    bellMesh.rotation.x = bellTiltRad;
    animGroup.add(bellMesh);

    const bellInnerGeo = makeLatheProfile([
        [0, L.bellFlareLen * 0.12],
        [L.rBellNeck * 0.70, L.bellFlareLen * 0.16],
        [L.rBellNeck * 1.10, L.bellFlareLen * 0.56],
        [L.rBellMouth * 0.80, L.bellFlareLen * 0.84],
        [L.rBellMouth * 0.76, L.bellFlareLen * 0.84],
        [L.rBellNeck * 0.62, L.bellFlareLen * 0.18],
        [0, L.bellFlareLen * 0.14]
    ], lodSeg(16, 10));
    const bellInnerMesh = makeMesh('sax_bell_inner_liner', bellInnerGeo, matInner, false);
    bellInnerMesh.position.copy(bellMesh.position);
    bellInnerMesh.rotation.copy(bellMesh.rotation);
    animGroup.add(bellInnerMesh);

    // ---- 3. Ferrule Joint Rings, U-Bow Bumper Guard & Bell-to-Body Brace ----
    const makeRingCollar = (name, rOuter, h, y, z, rotX) => {
        const g = makeLatheProfile([
            [0, -h * 0.5], [rOuter, -h * 0.5], [rOuter * 1.08, -h * 0.25],
            [rOuter * 1.08, h * 0.25], [rOuter, h * 0.5], [0, h * 0.5]
        ], lodSeg(14, 10));
        const m = makeMesh(name, g, matTrim);
        m.position.set(0, y, z);
        m.rotation.x = rotX;
        animGroup.add(m);
        return m;
    };
    const bodyTiltRad = Math.atan2(L.bodyLeanZ, L.bodyH);
    makeRingCollar('sax_bow_ferrule_rear', L.rBodyBot * 1.14, 0.022 * M, bowCenterY + 0.008 * M, bodyBotZ, bodyTiltRad);
    makeRingCollar('sax_bow_ferrule_front', L.rBellThroat * 1.12, 0.024 * M, bowCenterY + 0.010 * M, bellBaseZ, bellTiltRad);
    makeRingCollar('sax_neck_receiver_collar', L.rNeckTop * 1.38, 0.030 * M, bodyTopY - 0.006 * M, bodyTopZ, bodyTiltRad);

    const neckScrew = makeMesh('sax_neck_thumbscrew', makeRoundedBox(0.028 * M, 0.014 * M, 0.014 * M, 0.004 * M, 1, 2.5), matTrim);
    neckScrew.position.set(L.rNeckTop * 1.65, bodyTopY - 0.006 * M, bodyTopZ);
    animGroup.add(neckScrew);

    // Bow bumper guard along lower U-bow curve
    const guardPts = [];
    for (let i = 0; i <= 6; i++) {
        const ang = Math.PI * 1.18 + (i / 6) * Math.PI * 0.64;
        const rOff = L.rBow + L.rBowBot * 0.96;
        guardPts.push([0, bowCenterY + Math.sin(ang) * rOff, L.bowCenterZ + Math.cos(ang) * rOff]);
    }
    const bowGuard = markNamedPart(makeMesh('sax_bow_bumper_guard', makeTaperedTube(guardPts, 0.010 * M, { tubularSeg: 14, radialSeg: 8, profile: 'strap', aspect: 0.55, capEnds: true }), matTrim));
    animGroup.add(bowGuard);

    // Iconic bell-to-body structural brace
    const braceBodyPt = evalBodyAt(0.32);
    const braceBellY = bowCenterY + L.bellRiseH * 0.72;
    const braceBellZ = bellBaseZ + L.bellForwardZ * 0.72;
    makeStrutBetween('sax_bell_body_brace', [0, braceBodyPt.y, braceBodyPt.z], [0, braceBellY, braceBellZ], 0.011 * M, matTrim, { parent: animGroup, embed: 0.016 * M });
    const braceRing = makeMesh('sax_brace_emblem_ring', makeRoundedBox(0.030 * M, 0.030 * M, 0.018 * M, 0.008 * M, 2, 2.5), matTrim);
    braceRing.position.set(0, (braceBodyPt.y + braceBellY) * 0.5, (braceBodyPt.z + braceBellZ) * 0.5);
    animGroup.add(braceRing);

    // ---- 4. S-Crook Neck, Cork, Ebonite Mouthpiece, Brass Ligature & Cane Reed ----
    const neckPts = [
        [0, bodyTopY - 0.014 * M, bodyTopZ],
        [0, bodyTopY + 0.055 * M, bodyTopZ - 0.008 * M],
        [0, bodyTopY + 0.105 * M, bodyTopZ + 0.022 * M],
        [0, bodyTopY + 0.116 * M, bodyTopZ + 0.072 * M],
        [0, bodyTopY + 0.098 * M, bodyTopZ + 0.128 * M]
    ];
    const neckRadii = [L.rNeckTop * 0.96, L.rNeckTop * 0.90, L.rNeckTop * 0.84, L.rNeckTop * 0.78, L.rNeckTop * 0.70];
    const neckMesh = markNamedPart(makeMesh('sax_s_crook_neck', makeTaperedTube(neckPts, neckRadii, { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(12, 8), capEnds: true }), matBrass));
    animGroup.add(neckMesh);

    const octArchPts = [
        [0, bodyTopY + 0.042 * M, bodyTopZ - 0.014 * M],
        [0, bodyTopY + 0.114 * M, bodyTopZ + 0.004 * M],
        [0, bodyTopY + 0.132 * M, bodyTopZ + 0.068 * M],
        [0, bodyTopY + 0.112 * M, bodyTopZ + 0.096 * M]
    ];
    animGroup.add(makeMesh('sax_octave_key_arch', makeTaperedTube(octArchPts, 0.0045 * M, { tubularSeg: 12, radialSeg: 6, capEnds: true }), matTrim));

    // Align mouthpiece assembly along neck tip tangent
    const pPrev = neckPts[3];
    const pTip = neckPts[4];
    const neckDir = new THREE.Vector3(pTip[0] - pPrev[0], pTip[1] - pPrev[1], pTip[2] - pPrev[2]).normalize();
    const mpGroup = new THREE.Group();
    mpGroup.name = 'sax_mouthpiece_assembly';
    mpGroup.position.set(pTip[0], pTip[1], pTip[2]);
    mpGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), neckDir);
    animGroup.add(mpGroup);

    const rCork = L.rNeckTop * 0.82;
    const corkMesh = markNamedPart(makeMesh('sax_neck_cork', makeLatheProfile([
        [0, -0.012 * M], [rCork, -0.012 * M], [rCork * 0.98, 0.032 * M], [0, 0.032 * M]
    ], 12), matCork));
    const mpGeo = makeLatheProfile([
        [0, 0.022 * M], [rCork * 1.18, 0.022 * M], [rCork * 1.16, 0.056 * M],
        [rCork * 0.94, 0.088 * M], [rCork * 0.62, 0.108 * M], [0, 0.112 * M]
    ], 14, [1.0, 1.0, 0.84]);
    const mpMesh = markNamedPart(makeMesh('sax_ebonite_mouthpiece', mpGeo, matEbonite));
    const ligMesh = makeMesh('sax_brass_ligature', makeLatheProfile([
        [0, 0.034 * M], [rCork * 1.24, 0.034 * M], [rCork * 1.22, 0.062 * M], [0, 0.062 * M]
    ], 12, [1.0, 1.0, 0.92]), matTrim);
    const reedMesh = makeMesh('sax_cane_reed', makeRoundedBox(rCork * 1.15, 0.072 * M, 0.005 * M, 0.002 * M, 1, 2.4), matCork);
    reedMesh.position.set(0, 0.070 * M, -rCork * 0.92);
    reedMesh.rotation.x = 0.08;
    mpGroup.add(corkMesh, mpMesh, ligMesh, reedMesh);

    for (const dy of [0.042, 0.054]) {
        const lScrew = makeMesh(`sax_ligature_screw_${dy > 0.048 ? 'top' : 'bot'}`, makeRoundedBox(0.014 * M, 0.008 * M, 0.016 * M, 0.003 * M, 1, 2.4), matTrim);
        lScrew.position.set(0, dy * M, -rCork * 1.32);
        mpGroup.add(lScrew);
    }

    // ---- 5. Sculpted Key Stacks, Mother-of-Pearl Touchpieces, Rods & Guards ----
    const keyUs = [0.82, 0.73, 0.64, 0.48, 0.39, 0.30];
    const cupGeo = makeLatheProfile([[0, 0], [0.016 * M, 0], [0.017 * M, 0.010 * M], [0.014 * M, 0.014 * M], [0, 0.014 * M]], 12);
    const pearlGeo = makeLatheProfile([[0, 0], [0.012 * M, 0], [0.011 * M, 0.006 * M], [0.005 * M, 0.009 * M], [0, 0.009 * M]], 12);

    keyUs.forEach((u, idx) => {
        const pt = evalBodyAt(u);
        const kCup = makeMesh(`sax_key_cup_${idx + 1}`, cupGeo, matTrim);
        kCup.position.set(0, pt.y, pt.z + pt.rad * 0.85);
        kCup.rotation.x = Math.PI * 0.5 + bodyTiltRad;
        const kPearl = makeMesh(`sax_pearl_button_${idx + 1}`, pearlGeo, matPearl);
        kPearl.position.set(0, pt.y, pt.z + pt.rad * 0.85 + 0.011 * M);
        kPearl.rotation.x = Math.PI * 0.5 + bodyTiltRad;
        animGroup.add(kCup, kPearl);
    });

    // Side palm keys (+X) and trill keys (-X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pTop = evalBodyAt(0.86);
        const pBot = evalBodyAt(0.16);
        const rodOffX = sgn * (L.rBodyBot * 1.05 + 0.008 * M);
        makeStrutBetween(`sax_key_rod_${tag}`, [rodOffX, pBot.y, pBot.z + 0.012 * M], [rodOffX, pTop.y, pTop.z + 0.012 * M], 0.0042 * M, matTrim, { parent: animGroup });

        for (const uPost of [0.84, 0.52, 0.20]) {
            const pp = evalBodyAt(uPost);
            makeStrutBetween(`sax_rod_post_${tag}_${Math.round(uPost * 100)}`, [0, pp.y, pp.z + 0.008 * M], [rodOffX, pp.y, pp.z + 0.012 * M], 0.004 * M, matTrim, { parent: animGroup, embed: 0.008 * M });
        }

        const sideUs = sgn > 0 ? [0.78, 0.68, 0.25] : [0.74, 0.58];
        sideUs.forEach((u, i) => {
            const sp = evalBodyAt(u);
            const pad = makeMesh(`sax_side_key_${tag}_${i + 1}`, makeRoundedBox(0.016 * M, 0.030 * M, 0.018 * M, 0.006 * M, 1, 2.5), matTrim);
            pad.position.set(sgn * (sp.rad + 0.012 * M), sp.y, sp.z + 0.006 * M);
            animGroup.add(pad);
        });
    }

    // Pinky spatula table cluster (+X lower body)
    const pinkyPt = evalBodyAt(0.24);
    const pinkyTable = markNamedPart(makeMesh('sax_pinky_table', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * M, 0.068 * M, 0.036 * M, 0.006 * M, 2, 2.5)), matTrim));
    pinkyTable.position.set(pinkyPt.rad + 0.016 * M, pinkyPt.y, pinkyPt.z + 0.014 * M);
    const pinkyPearl = makeMesh('sax_pinky_pearl', makeRoundedBox(0.010 * M, 0.044 * M, 0.022 * M, 0.004 * M, 1, 2.5), matPearl);
    pinkyPearl.position.set(pinkyPt.rad + 0.021 * M, pinkyPt.y, pinkyPt.z + 0.014 * M);
    animGroup.add(pinkyTable, pinkyPearl);

    // Large low-note bell tone cups + arched wire key guards (L/R flanks of bell)
    const bigCupGeo = makeLatheProfile([[0, 0], [0.026 * M, 0], [0.028 * M, 0.012 * M], [0.022 * M, 0.016 * M], [0, 0.016 * M]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cy = bowCenterY + L.bellRiseH * (sgn > 0 ? 0.52 : 0.28);
        const cz = bellBaseZ + L.bellForwardZ * (sgn > 0 ? 0.52 : 0.28);
        const rLocal = L.rBellThroat + (sgn > 0 ? 0.52 : 0.28) * (L.rBellNeck - L.rBellThroat);
        const bCup = makeMesh(`sax_bell_key_cup_${tag}`, bigCupGeo, matTrim);
        bCup.position.set(sgn * (rLocal * 0.92), cy, cz);
        bCup.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(bCup);

        const gPts = [
            [sgn * (rLocal * 0.72), cy - 0.038 * M, cz - 0.014 * M],
            [sgn * (rLocal + 0.030 * M), cy - 0.022 * M, cz],
            [sgn * (rLocal + 0.034 * M), cy + 0.022 * M, cz],
            [sgn * (rLocal * 0.72), cy + 0.038 * M, cz + 0.014 * M]
        ];
        animGroup.add(makeMesh(`sax_bell_key_guard_${tag}`, makeTaperedTube(gPts, 0.005 * M, { tubularSeg: 12, radialSeg: 6, capEnds: true }), matTrim));
    }

    // ---- 6. Back-3/4 Polish: Rear Spine Thumb Hook, Thumb Rest & Strap Ring ----
    const hookPt = evalBodyAt(0.26);
    const hookPts = [
        [0, hookPt.y + 0.012 * M, hookPt.z - hookPt.rad * 0.75],
        [0, hookPt.y + 0.008 * M, hookPt.z - hookPt.rad - 0.026 * M],
        [0, hookPt.y - 0.016 * M, hookPt.z - hookPt.rad - 0.030 * M],
        [0, hookPt.y - 0.022 * M, hookPt.z - hookPt.rad - 0.012 * M]
    ];
    animGroup.add(markNamedPart(makeMesh('sax_rear_thumb_hook', makeTaperedTube(hookPts, 0.0065 * M, { tubularSeg: 12, radialSeg: 8, profile: 'strap', aspect: 0.6, capEnds: true }), matTrim)));

    const restPt = evalBodyAt(0.70);
    const thumbRest = makeMesh('sax_rear_thumb_rest', pearlGeo, matPearl);
    thumbRest.position.set(0, restPt.y, restPt.z - restPt.rad * 0.90);
    thumbRest.rotation.x = -Math.PI * 0.5 + bodyTiltRad;
    animGroup.add(thumbRest);

    const strapPt = evalBodyAt(0.46);
    const strapRingPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        strapRingPts.push([0, strapPt.y + Math.sin(a) * 0.014 * M, strapPt.z - strapPt.rad - 0.010 * M + Math.cos(a) * 0.014 * M]);
    }
    animGroup.add(makeMesh('sax_neck_strap_ring', makeTaperedTube(strapRingPts, 0.004 * M, { tubularSeg: 14, radialSeg: 6, closed: true }), matTrim));

    cupGeo.dispose();
    pearlGeo.dispose();
    bigCupGeo.dispose();

    // ---- 7. Optional Jazz Bell Mute & Clip-On Stage Mic ----
    const bellMouthY = bellMesh.position.y + Math.cos(bellTiltRad) * L.bellFlareLen;
    const bellMouthZ = bellMesh.position.z + Math.sin(bellTiltRad) * L.bellFlareLen;

    if (hasBellMute) {
        const muteGeo = makeLatheProfile([
            [0, L.bellFlareLen * 0.45],
            [L.rBellNeck * 0.85, L.bellFlareLen * 0.48],
            [L.rBellMouth * 0.72, L.bellFlareLen * 0.84],
            [L.rBellMouth * 0.78, L.bellFlareLen * 0.95],
            [L.rBellMouth * 0.55, L.bellFlareLen * 1.06],
            [0, L.bellFlareLen * 1.08]
        ], 16);
        const muteMesh = markNamedPart(makeMesh('sax_jazz_bell_mute', muteGeo, matVelvet));
        muteMesh.position.copy(bellMesh.position);
        muteMesh.rotation.copy(bellMesh.rotation);
        animGroup.add(muteMesh);

        const muteRing = makeMesh('sax_mute_cork_band', makeLatheProfile([
            [0, L.bellFlareLen * 0.76], [L.rBellMouth * 0.76, L.bellFlareLen * 0.76],
            [L.rBellMouth * 0.79, L.bellFlareLen * 0.86], [0, L.bellFlareLen * 0.86]
        ], 14), matCork);
        muteRing.position.copy(bellMesh.position);
        muteRing.rotation.copy(bellMesh.rotation);
        animGroup.add(muteRing);

        // Clip-on gooseneck stage mic clamped onto +X bell rim
        const clipX = L.rBellMouth * 0.96;
        const micClamp = makeMesh('sax_stage_mic_clamp', makeRoundedBox(0.024 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5), matFrame);
        micClamp.position.set(clipX, bellMouthY - 0.008 * M, bellMouthZ);
        animGroup.add(micClamp);

        const micPts = [
            [clipX, bellMouthY, bellMouthZ],
            [clipX + 0.022 * S, bellMouthY + 0.055 * S, bellMouthZ + 0.015 * S],
            [clipX - 0.032 * S, bellMouthY + 0.092 * S, bellMouthZ + 0.022 * S]
        ];
        animGroup.add(makeMesh('sax_mic_gooseneck', makeTaperedTube(micPts, 0.0045 * S, { tubularSeg: 12, radialSeg: 6, capEnds: true }), matFrame));

        const micHead = markNamedPart(makeMesh('sax_mic_capsule', makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, -0.020 * S], [0.015 * S, 0.008 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]
        ], 10), matTrim));
        micHead.position.set(clipX - 0.034 * S, bellMouthY + 0.090 * S, bellMouthZ + 0.022 * S);
        micHead.rotation.set(0.35, 0, 0.65);
        animGroup.add(micHead);

        const micLed = makeMesh('sax_mic_status_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
        micLed.position.set(clipX + 0.008 * S, bellMouthY + 0.006 * S, bellMouthZ + 0.010 * S);
        animGroup.add(micLed);
    }

    // ---- 8. Stage Tripod Stand OR Walnut Velvet Display Cradle ----
    let plaqueHost = null;

    if (hasStageStand) {
        const hubY = 0.095 * S;
        const hubMesh = markNamedPart(makeMesh('stand_tripod_hub', makeLatheProfile([
            [0, 0], [L.rHub, 0], [L.rHub * 1.06, 0.025 * S], [L.rHub * 0.82, 0.068 * S], [0, 0.068 * S]
        ], 16), matFrame));
        hubMesh.position.set(0, hubY - 0.02 * S, L.bowCenterZ);
        animGroup.add(hubMesh);

        // Subtle warm stage uplight LED ring around hub crown
        const ledRingPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ledRingPts.push([Math.cos(a) * L.rHub * 0.90, hubY + 0.046 * S, L.bowCenterZ + Math.sin(a) * L.rHub * 0.90]);
        }
        animGroup.add(makeMesh('stand_uplight_ring', makeTaperedTube(ledRingPts, 0.006 * S, { tubularSeg: 18, radialSeg: 6, closed: true }), matGlow, false));

        // 3 splayed tripod legs with matte rubber feet grounded at y = 0
        const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            const fx = Math.cos(a) * L.tripodSpread;
            const fz = L.bowCenterZ + Math.sin(a) * L.tripodSpread;
            makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, hubY + 0.015 * S, L.bowCenterZ], [fx, 0.014 * S, fz], 0.011 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
            const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matEbonite);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
        footGeo.dispose();

        // Central telescoping column + brass locking collar
        const colTopY = bowCenterY + L.bodyH * 0.34;
        makeStrutBetween('stand_center_column', [0, hubY + 0.03 * S, L.bowCenterZ], [0, colTopY, bodyBotZ + 0.042 * M], 0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        const lockCollar = makeMesh('stand_lock_collar', makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]
        ], 12), matTrim);
        lockCollar.position.set(0, (hubY + colTopY) * 0.52, (L.bowCenterZ + bodyBotZ + 0.042 * M) * 0.5);
        animGroup.add(lockCollar);

        // Lower velvet U-bow cradle yoke
        const cradleY = L.standLiftY;
        const cradleArm = makeStrutBetween('stand_lower_yoke_arm', [0, cradleY - 0.02 * S, L.bowCenterZ - 0.02 * M], [0, cradleY + 0.01 * M, L.bowCenterZ], 0.010 * S, matFrame, { parent: animGroup });
        const bowYokePts = [
            [-0.048 * M, cradleY + 0.036 * M, L.bowCenterZ],
            [-0.038 * M, cradleY + 0.004 * M, L.bowCenterZ],
            [0, cradleY - 0.006 * M, L.bowCenterZ],
            [0.038 * M, cradleY + 0.004 * M, L.bowCenterZ],
            [0.048 * M, cradleY + 0.036 * M, L.bowCenterZ]
        ];
        const bowYoke = markNamedPart(makeMesh('stand_velvet_bow_cradle', makeTaperedTube(bowYokePts, 0.014 * M, { tubularSeg: 14, radialSeg: 8, capEnds: true }), matVelvet));
        animGroup.add(bowYoke);

        // Upper velvet body support cradle
        const upPt = evalBodyAt(0.36);
        const upYokePts = [
            [-0.042 * M, upPt.y, upPt.z + 0.024 * M],
            [-0.032 * M, upPt.y, upPt.z - 0.018 * M],
            [0, upPt.y, upPt.z - 0.032 * M],
            [0.032 * M, upPt.y, upPt.z - 0.018 * M],
            [0.042 * M, upPt.y, upPt.z + 0.024 * M]
        ];
        animGroup.add(makeMesh('stand_velvet_upper_yoke', makeTaperedTube(upYokePts, 0.011 * M, { tubularSeg: 12, radialSeg: 8, capEnds: true }), matVelvet));

        // Front brass plaque housing mounted cleanly on the front tripod leg
        const plaqueBar = makeMesh('stand_plaque_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matTrim);
        plaqueBar.position.set(0, 0.068 * S, L.bowCenterZ + L.tripodSpread * 0.62);
        plaqueBar.rotation.x = -0.32;
        animGroup.add(plaqueBar);
        makeStrutBetween('stand_plaque_post', [0, 0.038 * S, L.bowCenterZ + L.tripodSpread * 0.62], [0, 0.062 * S, L.bowCenterZ + L.tripodSpread * 0.62], 0.008 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
        plaqueHost = plaqueBar;
        void cradleArm;
    } else {
        // Low-profile sculpted walnut & velvet display cradle plinth
        const plinth = markNamedPart(makeMesh('cradle_walnut_plinth', makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.014 * S, 2, 2.4, 0.94), matWood));
        plinth.position.set(0, L.cradleH * 0.5, L.bowCenterZ);
        animGroup.add(plinth);

        const trimStep = makeMesh('cradle_brass_trim', makeRoundedBox(L.cradleW * 0.90, 0.014 * S, L.cradleD * 0.90, 0.005 * S, 2, 2.5), matTrim);
        trimStep.position.set(0, L.cradleH + 0.006 * S, L.bowCenterZ);
        animGroup.add(trimStep);

        const velvetPad = makeMesh('cradle_velvet_deck', makeRecessedPanel(L.cradleW * 0.78, 0.024 * S, L.cradleD * 0.78, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matVelvet);
        velvetPad.position.set(0, L.cradleH + 0.020 * S, L.bowCenterZ);
        animGroup.add(velvetPad);

        // Twin velvet cradle saddles gripping the U-bow + rear brass upright post
        const bowYokePts = [
            [-0.052 * M, L.standLiftY + 0.038 * M, L.bowCenterZ],
            [-0.038 * M, L.standLiftY + 0.004 * M, L.bowCenterZ],
            [0, L.standLiftY - 0.006 * M, L.bowCenterZ],
            [0.038 * M, L.standLiftY + 0.004 * M, L.bowCenterZ],
            [0.052 * M, L.standLiftY + 0.038 * M, L.bowCenterZ]
        ];
        animGroup.add(makeMesh('cradle_velvet_saddle', makeTaperedTube(bowYokePts, 0.015 * M, { tubularSeg: 14, radialSeg: 8, capEnds: true }), matVelvet));

        const backSupportPt = evalBodyAt(0.24);
        makeStrutBetween('cradle_rear_brass_post', [0, L.cradleH + 0.010 * S, bodyBotZ - 0.025 * M], [0, backSupportPt.y, backSupportPt.z - backSupportPt.rad * 0.75], 0.010 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

        const glowStrip = makeMesh('cradle_uplight_strip', makeRoundedBox(L.cradleW * 0.56, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
        glowStrip.position.set(0, L.cradleH + 0.016 * S, L.bowCenterZ + L.cradleD * 0.36);
        animGroup.add(glowStrip);

        const plaqueHousing = makeMesh('cradle_plaque_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.050 * S, 0.016 * S, 0.005 * S, 2, 2.5)), matTrim);
        mountOnBounds(plaqueHousing, plinth, '+z', 0.004 * S, [0, 0, 0], animGroup);
        plaqueHost = plaqueHousing;
    }

    if (plaqueHost) {
        mountSurfaceDecal('sax_brass_nameplate_decal', plaqueHost, matPlaqueDecal, [0.145 * S, hasStageStand ? 0.058 * S : 0.040 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.standLiftY, L.bowCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('bell_fx', animGroup, [0, bellMouthY, bellMouthZ], [bellTiltRad, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_saxophone_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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