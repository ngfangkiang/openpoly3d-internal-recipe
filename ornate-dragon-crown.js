// Asset: ornate_dragon_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)
// Features: Host-envelope clearance, draconic relief crest, articulated wing fins, skinned rear plume

export const meta = {
    id: 'ornate_dragon_crown',
    name: 'Ornate Dragon Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'articulated_crest'],
    sceneTags: ['crown', 'dragon', 'royal', 'fantasy', 'headgear', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_gold',
            options: ['imperial_gold', 'obsidian_drake', 'celestial_jade']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.04,
            min: 1.0,
            max: 1.18,
            step: 0.02
        },
        gemCount: {
            type: 'number',
            group: 'structure',
            default: 5,
            min: 3,
            max: 7,
            step: 2
        },
        hasDragonPlume: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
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
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Imperial Dragon Sovereign',
            values: { colorway: 'imperial_gold', fitClearance: 1.04, gemCount: 5, hasDragonPlume: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sleek Prince Circlet',
            values: { colorway: 'imperial_gold', fitClearance: 1.0, gemCount: 3, hasDragonPlume: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Celestial High Emperor',
            values: { colorway: 'celestial_jade', fitClearance: 1.12, gemCount: 7, hasDragonPlume: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Ember Awakened',
            values: { colorway: 'obsidian_drake', fitClearance: 1.06, gemCount: 5, hasDragonPlume: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flared Drake Diadem',
            values: { colorway: 'obsidian_drake', fitClearance: 1.08, gemCount: 7, hasDragonPlume: false, openAmount: 1.0, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'golden_aegis_wings',
        'dragonscale_paladin_cape',
        'imperial_dragon_greatsword',
        'royal_drake_scepter'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeCreatureHeadLoft, makeSkinnedTube, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_drake', 'celestial_jade'], 'imperial_gold');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.18, 1.04);
    const gemCount = clampInt(options.gemCount, 3, 7, 5);
    const hasDragonPlume = options.hasDragonPlume !== undefined ? Boolean(options.hasDragonPlume) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, gemCount, hasDragonPlume, openAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_gold: {
            gold: '#D4A24C',
            trim: '#8C6226',
            velvet: '#8F1D2C',
            horn: '#EFE2C8',
            gem: '#D92638',
            core: '#FF9E2C'
        },
        obsidian_drake: {
            gold: '#3A414A',
            trim: '#525964',
            velvet: '#3E1C33',
            horn: '#C9BFA8',
            gem: '#C92A76',
            core: '#FF3B6B'
        },
        celestial_jade: {
            gold: '#C4CFD9',
            trim: '#4D7D72',
            velvet: '#1E4A5C',
            horn: '#F3EFE4',
            gem: '#22B59A',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rBaseInX = Math.max(0.185, clr.innerRx || 0.195) * S;
    const rBaseInZ = Math.max(0.185, clr.innerRz || 0.205) * S;
    const bandThick = 0.026 * S;
    const L = strictLayout({
        S,
        rInX: rBaseInX,
        rInZ: rBaseInZ,
        rOutX: rBaseInX + bandThick,
        rOutZ: rBaseInZ + bandThick,
        rzScale: rBaseInZ / rBaseInX,
        bandThick,
        bandH: 0.056 * S,
        railY0: 0.058 * S,
        railH: 0.022 * S,
        spireBaseY: 0.074 * S,
        spireH: 0.105 * S,
        crestCenterY: 0.088 * S,
        cushionTopY: 0.118 * S,
        coreLiftY: openAmount * 0.026 * S,
        wingFlareRad: openAmount * 0.42
    });

    const matGold = makeMat('mat_crown_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_crown_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'scales', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_crown_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.54, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matGem = makeMat('mat_crown_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_crown_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matRearSigil = makeCanvasDecal('mat_crown_sigil_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.gold,
            accentColor: pal.core,
            transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.32,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.05,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.gold);
        if (matByName.mat_crown_trim) matByName.mat_crown_trim.color.set(p.trim);
        if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
        if (matByName.mat_crown_horn) matByName.mat_crown_horn.color.set(p.horn);
        if (matByName.mat_crown_gem) matByName.mat_crown_gem.color.set(p.gem);
        if (matByName.mat_crown_core) {
            matByName.mat_crown_core.color.set(p.core);
            setDayEmissive(matByName.mat_crown_core, p.core, 0.30);
            setNightEmissive(matByName.mat_crown_core, p.core, 1.50);
        }
    });

    const crownBody = markNamedPart(makeGroup('crown_circlet_group'));
    animGroup.add(crownBody);

    // 1. Primary Circlet Band, Velvet Liner, Upper Rail & Royal Cushion Dome
    const segRing = lodSeg(36, 20);
    const bandPairs = [
        [L.rInX + 0.008 * S, 0.0],
        [L.rOutX - 0.004 * S, 0.0],
        [L.rOutX + 0.003 * S, 0.008 * S],
        [L.rOutX, 0.016 * S],
        [L.rOutX - 0.002 * S, L.bandH - 0.010 * S],
        [L.rOutX + 0.004 * S, L.bandH],
        [L.rInX + 0.008 * S, L.bandH],
        [L.rInX + 0.008 * S, 0.0]
    ];
    const bandMesh = markNamedPart(makeMesh(
        'crown_band_lower',
        makeLatheProfile(bandPairs, segRing, [1, 1, L.rzScale], 32),
        matGold
    ));
    crownBody.add(bandMesh);

    const linerPairs = [
        [L.rInX, 0.003 * S],
        [L.rInX + 0.010 * S, 0.003 * S],
        [L.rInX + 0.010 * S, L.bandH + 0.014 * S],
        [L.rInX, L.bandH + 0.010 * S],
        [L.rInX, 0.003 * S]
    ];
    crownBody.add(markNamedPart(makeMesh(
        'crown_velvet_liner',
        makeLatheProfile(linerPairs, segRing, [1, 1, L.rzScale], 28),
        matVelvet
    )));

    const railPairs = [
        [L.rInX + 0.012 * S, L.railY0],
        [L.rOutX - 0.005 * S, L.railY0],
        [L.rOutX + 0.006 * S, L.railY0 + L.railH * 0.5],
        [L.rOutX - 0.004 * S, L.railY0 + L.railH],
        [L.rInX + 0.012 * S, L.railY0 + L.railH],
        [L.rInX + 0.012 * S, L.railY0]
    ];
    crownBody.add(markNamedPart(makeMesh(
        'crown_band_upper',
        makeLatheProfile(railPairs, segRing, [1, 1, L.rzScale], 32),
        matTrim
    )));

    const cushionPairs = [
        [0, L.bandH + 0.004 * S],
        [L.rInX + 0.004 * S, L.bandH + 0.004 * S],
        [L.rInX + 0.002 * S, L.bandH + 0.022 * S],
        [L.rInX * 0.82, L.cushionTopY - 0.022 * S],
        [L.rInX * 0.45, L.cushionTopY - 0.006 * S],
        [0, L.cushionTopY]
    ];
    crownBody.add(markNamedPart(makeMesh(
        'crown_inner_cushion',
        makeLatheProfile(cushionPairs, segRing, [1, 1, L.rzScale], 20),
        matVelvet
    )));

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.028 * S, 0.009 * S],
        [0.014 * S, 0.018 * S],
        [0.018 * S, 0.032 * S],
        [0, 0.044 * S]
    ], lodSeg(14, 10));
    const topFinial = makeMesh('crown_top_finial', finialGeo, matGold);
    topFinial.position.set(0, L.cushionTopY - 0.008 * S, 0);
    crownBody.add(topFinial);

    // 2. Hero Front Dragon Crest, Relief Head, Horns, Whiskers & Energy Core
    const crestPlinthPts = [
        [-0.042 * S, 0.0],
        [0.042 * S, 0.0],
        [0.056 * S, 0.052 * S],
        [0.036 * S, 0.120 * S],
        [0.0, 0.162 * S],
        [-0.036 * S, 0.120 * S],
        [-0.056 * S, 0.052 * S]
    ];
    const crestPlinth = markNamedPart(makeMesh(
        'dragon_crest_plinth',
        makeBeveledExtrude(crestPlinthPts, 0.022 * S, 0.005 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matTrim
    ));
    crestPlinth.position.set(0, 0.012 * S, L.rOutZ - 0.008 * S);
    crownBody.add(crestPlinth);

    const dragonHeadSpec = {
        headProfile: 'draconic',
        headLen: 0.088 * S,
        craniumW: 0.044 * S,
        craniumH: 0.040 * S,
        snoutW: 0.022 * S,
        snoutH: 0.020 * S,
        snoutDrop: 0.006 * S,
        browRidge: 0.008 * S
    };
    const dragonHeadMesh = markNamedPart(makeMesh(
        'dragon_head_sculpt',
        makeCreatureHeadLoft(dragonHeadSpec),
        matGold
    ));
    dragonHeadMesh.position.set(0, L.crestCenterY - 0.016 * S, L.rOutZ + 0.006 * S);
    dragonHeadMesh.rotation.x = -0.14;
    crownBody.add(dragonHeadMesh);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.018 * S, L.crestCenterY + 0.004 * S, L.rOutZ + 0.010 * S],
            [sgn * 0.044 * S, L.crestCenterY + 0.048 * S, L.rOutZ - 0.004 * S],
            [sgn * 0.068 * S, L.crestCenterY + 0.098 * S, L.rOutZ - 0.028 * S],
            [sgn * 0.056 * S, L.crestCenterY + 0.132 * S, L.rOutZ - 0.046 * S]
        ];
        crownBody.add(markNamedPart(makeMesh(
            `dragon_horn_${side}`,
            makeTaperedTube(hornPts, [0.013 * S, 0.010 * S, 0.006 * S, 0.002 * S], lodSeg(14, 8), lodSeg(8, 6)),
            matHorn
        )));

        const whiskerPts = [
            [sgn * 0.014 * S, L.crestCenterY - 0.024 * S, L.rOutZ + 0.056 * S],
            [sgn * 0.052 * S, L.crestCenterY - 0.036 * S, L.rOutZ + 0.038 * S],
            [sgn * 0.092 * S, L.crestCenterY - 0.048 * S, L.rOutZ - 0.004 * S],
            [sgn * 0.118 * S, L.crestCenterY - 0.034 * S, L.rOutZ - 0.042 * S]
        ];
        crownBody.add(makeMesh(
            `dragon_whisker_${side}`,
            makeTaperedTube(whiskerPts, [0.006 * S, 0.005 * S, 0.004 * S, 0.002 * S], lodSeg(12, 8), 6),
            matGold
        ));

        const eyeMesh = makeMesh(
            `dragon_eye_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)),
            matCore,
            false
        );
        eyeMesh.position.set(sgn * 0.017 * S, L.crestCenterY - 0.010 * S, L.rOutZ + 0.038 * S);
        crownBody.add(eyeMesh);

        const clawPts = [
            [sgn * 0.024 * S, L.crestCenterY + 0.052 * S, L.rOutZ - 0.002 * S],
            [sgn * 0.034 * S, L.crestCenterY + 0.082 * S, L.rOutZ + 0.010 * S],
            [sgn * 0.020 * S, L.crestCenterY + 0.106 * S, L.rOutZ + 0.008 * S]
        ];
        crownBody.add(makeMesh(
            `dragon_core_claw_${side}`,
            makeTaperedTube(clawPts, [0.007 * S, 0.005 * S, 0.0025 * S], 10, 6),
            matGold
        ));
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crestCenterY + 0.088 * S, L.rOutZ + 0.006 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 1.1 }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { pos: [0, L.coreLiftY, 0] });
    const coreOrb = markNamedPart(makeMesh(
        'dragon_core_orb',
        makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)),
        matCore,
        false
    ));
    coreOrb.scale.set(0.88, 1.35, 0.88);
    coreOffset.add(coreOrb);

    // 3. Articulated Side Dragon-Wing Temple Crests (openAmount State Knob)
    const wingBladePts = [
        [0.0, 0.0],
        [0.020 * S, 0.012 * S],
        [0.034 * S, 0.068 * S],
        [0.022 * S, 0.128 * S],
        [0.004 * S, 0.148 * S],
        [-0.010 * S, 0.086 * S],
        [-0.008 * S, 0.016 * S]
    ];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(
            `wing_crest_${side}_pivot`,
            animGroup,
            [sgn * (L.rOutX - 0.004 * S), 0.056 * S, 0.018 * S],
            {
                role: 'wing_crest',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-35, 10] : [-10, 35] }
            }
        ));
        const wingHost = makeOffsetGroup(wingPivot, `wing_crest_${side}_offset`, {
            rot: [0, 0, -sgn * L.wingFlareRad]
        });

        const knuckle = makeMesh(
            `wing_crest_knuckle_${side}`,
            makeRoundedBox(0.026 * S, 0.030 * S, 0.034 * S, 0.007 * S, 2, 2.4),
            matTrim
        );
        wingHost.add(knuckle);

        const sparPts = [
            [0, 0, 0],
            [sgn * 0.028 * S, 0.056 * S, -0.024 * S],
            [sgn * 0.044 * S, 0.122 * S, -0.072 * S],
            [sgn * 0.032 * S, 0.158 * S, -0.106 * S]
        ];
        wingHost.add(makeMesh(
            `wing_crest_spar_${side}`,
            makeTaperedTube(sparPts, [0.010 * S, 0.008 * S, 0.005 * S, 0.002 * S], lodSeg(12, 8), 6),
            matGold
        ));

        for (let f = 0; f < 3; f++) {
            const scaleF = 1.0 - f * 0.22;
            const blade = makeMesh(
                `wing_crest_pinion_${side}_${f + 1}`,
                makeBeveledExtrude(wingBladePts, 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }),
                f === 0 ? matGold : matTrim
            );
            blade.scale.set(1.0, scaleF, scaleF);
            blade.position.set(sgn * (0.012 + f * 0.008) * S, (0.012 + f * 0.018) * S, -(0.008 + f * 0.036) * S);
            blade.rotation.set(-0.34 - f * 0.16, sgn * 0.18, -sgn * (0.14 + f * 0.06));
            wingHost.add(blade);
        }
    }

    // 4. Circumferential Gothic-Draconic Spires, Rivets & Dynamic Gems (gemCount)
    const spirePts = [
        [-0.024 * S, 0.0],
        [0.024 * S, 0.0],
        [0.018 * S, 0.034 * S],
        [0.028 * S, 0.056 * S],
        [0.010 * S, 0.078 * S],
        [0.0, L.spireH],
        [-0.010 * S, 0.078 * S],
        [-0.028 * S, 0.056 * S],
        [-0.018 * S, 0.034 * S]
    ];
    const spireGeo = makeBeveledExtrude(spirePts, 0.014 * S, 0.003 * S, { cornerRadius: 0.003 * S, bevelSegments: 2 });
    const spireAnglesDeg = [42, -42, 118, -118, 152, -152];
    for (let i = 0; i < spireAnglesDeg.length; i++) {
        const ang = (spireAnglesDeg[i] * Math.PI) / 180;
        const sx = Math.sin(ang) * (L.rOutX - 0.008 * S);
        const sz = Math.cos(ang) * (L.rOutZ - 0.008 * S);
        const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, i % 2 === 0 ? matGold : matTrim);
        const hMul = Math.abs(spireAnglesDeg[i]) < 60 ? 1.05 : 0.88;
        spire.scale.set(1.0, hMul, 1.0);
        spire.position.set(sx, L.spireBaseY - 0.008 * S, sz);
        spire.rotation.order = 'YXZ';
        spire.rotation.y = ang;
        spire.rotation.x = -0.10;
        crownBody.add(spire);
    }

    const rivetGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0075 * S, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCount = 8;
    for (let i = 0; i < rivetCount; i++) {
        const ang = ((i + 0.5) / rivetCount) * Math.PI * 2;
        const rx = Math.sin(ang) * (L.rOutX + 0.002 * S);
        const rz = Math.cos(ang) * (L.rOutZ + 0.002 * S);
        const rivet = makeMesh(`crown_rim_rivet_${i + 1}`, rivetGeo, matTrim);
        rivet.position.set(rx, 0.014 * S, rz);
        rivet.rotation.y = ang;
        crownBody.add(rivet);
    }

    // Dynamic gems spaced around circlet (1 rear at 180 deg + symmetric pairs)
    const gemAnglesDeg = [180];
    const sidePairs = Math.floor((gemCount - 1) / 2);
    for (let p = 0; p < sidePairs; p++) {
        const frac = (p + 1) / (sidePairs + 1);
        const deg = 32 + frac * 116;
        gemAnglesDeg.push(deg, -deg);
    }
    const bezelGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (let i = 0; i < gemAnglesDeg.length; i++) {
        const ang = (gemAnglesDeg[i] * Math.PI) / 180;
        const gx = Math.sin(ang) * (L.rOutX - 0.002 * S);
        const gz = Math.cos(ang) * (L.rOutZ - 0.002 * S);
        const bezel = makeMesh(`crown_gem_bezel_${i + 1}`, bezelGeo, matTrim);
        bezel.position.set(gx, L.bandH * 0.52, gz);
        bezel.rotation.y = ang;
        crownBody.add(bezel);

        const gem = makeMesh(`crown_gem_${i + 1}`, gemGeo, matGem);
        gem.scale.set(0.95, 1.25, 0.68);
        gem.position.set(
            Math.sin(ang) * (L.rOutX + 0.006 * S),
            L.bandH * 0.52,
            Math.cos(ang) * (L.rOutZ + 0.006 * S)
        );
        gem.rotation.y = ang;
        crownBody.add(gem);
    }

    // 5. Rear Heraldic Shield Plate + Circular Sigil Decal & Optional Skinned Plume
    const rearShield = markNamedPart(makeMesh(
        'crown_rear_shield',
        makeRoundedBox(0.072 * S, 0.088 * S, 0.020 * S, 0.008 * S, 2, 2.4),
        matGold
    ));
    rearShield.position.set(0, L.bandH + 0.022 * S, -(L.rOutZ - 0.004 * S));
    crownBody.add(rearShield);

    mountSurfaceDecal('crown_rear_sigil_decal', rearShield, matRearSigil, [0.052 * S, 0.052 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    if (hasDragonPlume) {
        const clasp = markNamedPart(makeMesh(
            'crown_rear_clasp',
            makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.5),
            matTrim
        ));
        clasp.position.set(0, 0.046 * S, -(L.rOutZ + 0.008 * S));
        crownBody.add(clasp);

        const tasselPivot = markNamedPart(mountPivotAtLocal(
            'tassel_pivot',
            animGroup,
            [0, 0.042 * S, -(L.rOutZ + 0.016 * S)],
            {
                role: 'rear_plume',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-5, 45], z: [-22, 22] }
            }
        ));

        const plumePts = [
            [0, 0, 0],
            [0, -0.048 * S, -0.046 * S],
            [0, -0.118 * S, -0.078 * S],
            [0, -0.195 * S, -0.094 * S]
        ];
        const plumeRig = makeSkinnedTube(
            'dragon_rear_plume',
            plumePts,
            [0.020 * S, 0.026 * S, 0.022 * S, 0.007 * S],
            matVelvet,
            {
                boneCount: 3,
                bonePrefix: 'tassel',
                parent: tasselPivot,
                pinRoot: true,
                profile: 'ribbon',
                aspect: 0.32,
                normalHint: [0, 0, -1],
                tubularSeg: lodSeg(16, 10),
                radialSeg: 8
            }
        );

        const aglet = makeMesh(
            'dragon_plume_aglet',
            makeLatheProfile([
                [0, 0],
                [0.010 * S, 0],
                [0.012 * S, -0.016 * S],
                [0.005 * S, -0.034 * S],
                [0, -0.042 * S]
            ], 10),
            matGold
        );
        aglet.position.set(plumeRig.tipLocalPos[0], plumeRig.tipLocalPos[1], plumeRig.tipLocalPos[2]);
        plumeRig.tipBone.add(aglet);
    }

    // 6. Standard Wearable Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_crown_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.085 * S, 0],
        halfExtents: [L.rOutX + 0.03 * S, 0.095 * S, L.rOutZ + 0.03 * S],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_dragon_crest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crestCenterY + 0.04 * S, L.rOutZ + 0.025 * S],
        halfExtents: [0.075 * S, 0.095 * S, 0.055 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}