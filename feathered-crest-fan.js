// Asset: feathered_crest_fan | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Ceremonial feathered crest fan headdress with articulated fan spread, 3-tier plumage, and skinned ribbons.
// Rig: handheld_showcase | Pivot: attach-point (socket_head_top) | hairOcclusion: none

export const meta = {
    id: 'feathered_crest_fan',
    name: 'Feathered Crest Fan',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'articulated_crest_fan'],
    sceneTags: ['hat', 'crown', 'feathers', 'wearable', 'ceremonial', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_phoenix',
            options: ['imperial_phoenix', 'peacock_celestial', 'obsidian_masquerade']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        featherPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Phoenix Crest',
            values: { colorway: 'imperial_phoenix', fitClearance: 1.0, featherPairs: 4, hasRibbon: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Diadem',
            values: { colorway: 'imperial_phoenix', fitClearance: 0.95, featherPairs: 3, hasRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Celestial Fan',
            values: { colorway: 'peacock_celestial', fitClearance: 1.1, featherPairs: 6, hasRibbon: true, openAmount: 1.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nocturne Masquerade',
            values: { colorway: 'obsidian_masquerade', fitClearance: 1.0, featherPairs: 5, hasRibbon: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Royal Court Plume',
            values: { colorway: 'peacock_celestial', fitClearance: 1.05, featherPairs: 5, hasRibbon: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gilded_masquerade_mask', 'royal_velvet_cape', 'phoenix_war_fan', 'ceremonial_circlet_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeStrutBetween, makeFeatherGeo, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_phoenix', 'peacock_celestial', 'obsidian_masquerade'], 'imperial_phoenix');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const featherPairs = clampInt(options.featherPairs, 3, 6, 4);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, featherPairs, hasRibbon, openAmount, nightMode, scale: S });

    const PALETTES = {
        imperial_phoenix: {
            metal: '#D4A24C',
            metalDark: '#7C5A24',
            featherPrimary: '#C93B4B',
            featherMid: '#FFF6E5',
            velvet: '#6D1D2C',
            core: '#FF9E2C',
            decalBg: '#5C1826'
        },
        peacock_celestial: {
            metal: '#D8B15B',
            metalDark: '#3E5E6E',
            featherPrimary: '#1D7874',
            featherMid: '#2F6FD6',
            velvet: '#1B3B5A',
            core: '#00E5FF',
            decalBg: '#16354D'
        },
        obsidian_masquerade: {
            metal: '#B8C4D0',
            metalDark: '#3A414A',
            featherPrimary: '#2D2A3E',
            featherMid: '#9B3A5A',
            velvet: '#1E1B29',
            core: '#FF3B6B',
            decalBg: '#261D30'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_phoenix;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const L = strictLayout({
        S,
        innerRx: Math.max(0.148, clr.innerRx || 0.155) * S,
        innerRz: Math.max(0.154, clr.innerRz || 0.162) * S,
        bandY: 0.032 * S,
        bandThick: 0.018 * S,
        shieldW: 0.112 * S,
        shieldH: 0.118 * S,
        shieldD: 0.024 * S,
        fanPivotY: 0.068 * S,
        fanPivotZ: (Math.max(0.154, clr.innerRz || 0.162) - 0.018) * S,
        primaryBaseLen: 0.29 * S,
        midBaseLen: 0.195 * S,
        collarBaseLen: 0.115 * S,
        fanSpreadHalfDeg: (56 + openAmount * 26)
    });

    const matMetal = makeMat('mat_crest_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matMetalDark = makeMat('mat_crest_trim_dark', 'secondary_trim', {
        color: pal.metalDark, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matFeatherPrimary = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.featherPrimary, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFeatherMid = makeMat('mat_feather_mid', 'cloth_accent', {
        color: pal.featherMid, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matVelvet = makeMat('mat_crest_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_crest_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_emblem_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.decalBg,
            primaryColor: pal.metal,
            accentColor: pal.core,
            transparentBg: false
        });
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_phoenix;
        if (matByName.mat_crest_metal) matByName.mat_crest_metal.color.set(p.metal);
        if (matByName.mat_crest_trim_dark) matByName.mat_crest_trim_dark.color.set(p.metalDark);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.featherPrimary);
        if (matByName.mat_feather_mid) matByName.mat_feather_mid.color.set(p.featherMid);
        if (matByName.mat_crest_velvet) matByName.mat_crest_velvet.color.set(p.velvet);
        if (matByName.mat_crest_core) {
            matByName.mat_crest_core.color.set(p.core);
            setDayEmissive(matByName.mat_crest_core, p.core, 0.25);
            setNightEmissive(matByName.mat_crest_core, p.core, 1.45);
        }
    });

    // 1. Primary Circlet Base & Inner Velvet Cushion (clears skull envelope)
    const circletGroup = markNamedPart(makeGroup('circlet_assembly'));
    animGroup.add(circletGroup);

    const ringPts = [];
    const linerPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const frontLift = Math.max(0, Math.cos(a)) * 0.016 * S;
        const rxOuter = L.innerRx + L.bandThick * 0.75;
        const rzOuter = L.innerRz + L.bandThick * 0.75;
        ringPts.push([Math.sin(a) * rxOuter, L.bandY + frontLift, Math.cos(a) * rzOuter]);
        const rxInner = L.innerRx + L.bandThick * 0.15;
        const rzInner = L.innerRz + L.bandThick * 0.15;
        linerPts.push([Math.sin(a) * rxInner, L.bandY - 0.008 * S + frontLift * 0.85, Math.cos(a) * rzInner]);
    }

    const circletBand = markNamedPart(makeMesh('circlet_gold_band', makeTaperedTube(ringPts, L.bandThick, 40, 10, {
        profile: 'd_trim', aspect: 1.45, closed: true, normalHint: [0, 1, 0]
    }), matMetal));
    const velvetLiner = makeMesh('circlet_velvet_liner', makeTaperedTube(linerPts, L.bandThick * 0.72, 36, 8, {
        profile: 'round', closed: true
    }), matVelvet);
    circletGroup.add(circletBand, velvetLiner);

    // Temple medallions, domed rivets & rear clasp for 360-degree polish
    const rMedallion = 0.026 * S;
    const rStud = 0.009 * S;
    const medallionGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 0.92, 0.009 * S],
        [rMedallion * 0.55, 0.015 * S], [0, 0.017 * S]
    ], 14);
    const studGeo = makeLatheProfile([
        [0, 0], [rStud, 0], [rStud * 0.85, 0.007 * S], [0, 0.010 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * (L.innerRx + L.bandThick * 0.95);
        const tz = 0.025 * S;
        const boss = makeMesh(`temple_medallion_${side}`, medallionGeo, matMetal);
        boss.position.set(tx, L.bandY + 0.004 * S, tz);
        boss.rotation.z = -sgn * Math.PI * 0.5;
        const stud = makeMesh(`temple_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
        stud.position.set(tx + sgn * 0.013 * S, L.bandY + 0.004 * S, tz);
        circletGroup.add(boss, stud);
    }

    const rearClasp = markNamedPart(makeMesh('rear_clasp_buckle', makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetalDark));
    rearClasp.position.set(0, L.bandY, -(L.innerRz + L.bandThick * 0.95));
    const rearKnot = makeMesh('rear_velvet_knot', makeRoundedBox(0.036 * S, 0.030 * S, 0.022 * S, 0.010 * S, 2, 2.4), matVelvet);
    rearKnot.position.set(0, L.bandY - 0.002 * S, -(L.innerRz + L.bandThick * 1.45));
    circletGroup.add(rearClasp, rearKnot);

    // 2. Front Heraldic Crest Shield & Articulated Core Jewel
    const shieldPts = [
        [0, -L.shieldH * 0.52],
        [L.shieldW * 0.44, -L.shieldH * 0.24],
        [L.shieldW * 0.50, L.shieldH * 0.26],
        [L.shieldW * 0.22, L.shieldH * 0.48],
        [0, L.shieldH * 0.54],
        [-L.shieldW * 0.22, L.shieldH * 0.48],
        [-L.shieldW * 0.50, L.shieldH * 0.26],
        [-L.shieldW * 0.44, -L.shieldH * 0.24]
    ];
    const shieldZ = L.innerRz + L.bandThick * 1.05;
    const shieldY = L.bandY + 0.058 * S;
    const crestShield = markNamedPart(makeMesh('front_crest_shield', makeBeveledExtrude(shieldPts, L.shieldD, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), matMetal));
    crestShield.position.set(0, shieldY, shieldZ);
    circletGroup.add(crestShield);

    mountSurfaceDecal('crest_front_emblem', crestShield, matCrestDecal, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.006 * S], conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scrollPts = [
            [sgn * (L.shieldW * 0.42), shieldY - 0.022 * S, shieldZ - 0.004 * S],
            [sgn * (L.shieldW * 0.82), shieldY - 0.008 * S, shieldZ - 0.018 * S],
            [sgn * (L.shieldW * 1.02), shieldY + 0.024 * S, shieldZ - 0.036 * S]
        ];
        const scroll = makeMesh(`crest_wing_scroll_${side}`, makeTaperedTube(scrollPts, [0.013 * S, 0.010 * S, 0.006 * S], 12, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        }), matMetal);
        const bezelStud = makeMesh(`crest_bezel_stud_${side}`, studGeo, matMetalDark);
        bezelStud.position.set(sgn * (L.shieldW * 0.34), shieldY + 0.028 * S, shieldZ + L.shieldD * 0.48);
        bezelStud.rotation.x = Math.PI * 0.5;
        circletGroup.add(scroll, bezelStud);
    }

    // Crown finial pedestal + core_pivot above crest shield (zero decal occlusion)
    const finialBase = makeMesh('crest_finial_bezel', makeRoundedBox(0.046 * S, 0.036 * S, 0.032 * S, 0.010 * S, 2, 2.5), matMetalDark);
    finialBase.position.set(0, shieldY + L.shieldH * 0.52, shieldZ + 0.006 * S);
    circletGroup.add(finialBase);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', circletGroup, [0, shieldY + L.shieldH * 0.56, shieldZ + 0.024 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('crest_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    corePivot.add(coreGem);

    // 3. Articulated Sweeping Feathered Crest Fan (Zeroed Pivot + Offset Sink)
    const crestFanPivot = markNamedPart(mountPivotAtLocal('crest_fan_pivot', animGroup, [0, L.fanPivotY, L.fanPivotZ], {
        role: 'crest_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 25] }, defaultOpenRatio: openAmount
    }));
    const fanTiltRad = (-0.28 + openAmount * 0.26);
    const crestFanOffset = makeOffsetGroup(crestFanPivot, 'crest_fan_offset', { rot: [fanTiltRad, 0, 0] });

    // Sculpted rear fan arch spine, struts & rear medallion (Back 3/4 craftsmanship)
    const archPts = [];
    const archSpanRad = (L.fanSpreadHalfDeg * 0.72) * Math.PI / 180;
    const rArch = 0.092 * S;
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const ang = -archSpanRad + u * archSpanRad * 2;
        archPts.push([Math.sin(ang) * rArch, Math.cos(ang) * rArch * 0.85, -0.024 * S]);
    }
    const fanArchRib = markNamedPart(makeMesh('fan_arch_spine', makeTaperedTube(archPts, 0.013 * S, 18, 8, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    }), matMetal));
    crestFanOffset.add(fanArchRib);

    const rearMedallion = markNamedPart(makeMesh('fan_rear_medallion', makeRoundedBox(0.088 * S, 0.072 * S, 0.022 * S, 0.012 * S, 2, 2.5), matMetalDark));
    rearMedallion.position.set(0, 0.044 * S, -0.032 * S);
    crestFanOffset.add(rearMedallion);

    mountSurfaceDecal('fan_rear_emblem', rearMedallion, matCrestDecal, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sx of [-0.058 * S, 0, 0.058 * S]) {
        const strut = makeStrutBetween(`fan_rear_strut_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}`,
            [0, 0.032 * S, -0.026 * S],
            [sx, 0.086 * S, -0.024 * S],
            [0.007 * S, 0.005 * S], matMetal, { embed: 0.010 * S, parent: crestFanOffset });
        void strut;
    }

    // 3-Tier Shingled Sculpted Feathers (Outer Primary -> Middle Covert -> Inner Collar)
    const primaryCount = featherPairs * 2 + 1;
    const halfArcRad = (L.fanSpreadHalfDeg * Math.PI) / 180;
    const featherStyle = colorway === 'imperial_phoenix' ? 'plume_phoenix' : 'avian_organic';

    for (let i = 0; i < primaryCount; i++) {
        const t = primaryCount > 1 ? (i / (primaryCount - 1)) * 2 - 1 : 0; // -1 .. +1
        const absT = Math.abs(t);
        const ang = t * halfArcRad;
        const len = L.primaryBaseLen * (1.0 - absT * 0.28) * (0.94 + openAmount * 0.10);
        const width = 0.068 * S * (1.0 - absT * 0.16);
        const thick = 0.011 * S;
        const sideTag = t <= 0 ? 'l' : 'r';

        const slot = makeGroup(`primary_feather_slot_${i + 1}`);
        slot.position.set(0, 0.032 * S, -0.016 * S - absT * 0.008 * S);
        slot.rotation.z = ang;
        crestFanOffset.add(slot);

        const fGeo = makeFeatherGeo(len, width, thick, {
            segL: 6, ringPts: 6, droop: 0.032 * S, curveX: t * 0.018 * S,
            side: sideTag, asymmetry: 0.28, tipSharpness: 0.65, style: featherStyle
        });
        const fMesh = makeMesh(`primary_feather_${i + 1}`, fGeo, matFeatherPrimary);
        const jitter = (rand() - 0.5) * 0.035;
        fMesh.rotation.set(-Math.PI * 0.5 - 0.06 - absT * 0.06 + jitter, 0, t * 0.12);
        slot.add(fMesh);

        // Luminous ocellus tip bead on inner & central primaries (night focal sparkles)
        if (i % 2 === 0 || i === featherPairs) {
            const gemSlot = makeMesh(`feather_ocellus_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matCore, false);
            gemSlot.position.set(0, len * 0.78, 0.008 * S);
            gemSlot.scale.set(0.85, 1.35, 0.55);
            slot.add(gemSlot);
        }
    }

    // Middle Covert Tier (contrasting secondary color, +Z stepped cleanly in front of primaries)
    const midCount = Math.max(3, featherPairs * 2 - 1);
    const midHalfArc = halfArcRad * 0.84;
    for (let i = 0; i < midCount; i++) {
        const t = midCount > 1 ? (i / (midCount - 1)) * 2 - 1 : 0;
        const absT = Math.abs(t);
        const ang = t * midHalfArc;
        const len = L.midBaseLen * (1.0 - absT * 0.24);
        const width = 0.056 * S * (1.0 - absT * 0.14);
        const slot = makeGroup(`covert_feather_slot_${i + 1}`);
        slot.position.set(0, 0.028 * S, -0.002 * S - absT * 0.005 * S);
        slot.rotation.z = ang;
        crestFanOffset.add(slot);

        const fGeo = makeFeatherGeo(len, width, 0.009 * S, {
            segL: 5, ringPts: 6, droop: 0.022 * S, curveX: t * 0.012 * S,
            side: t <= 0 ? 'l' : 'r', asymmetry: 0.22, tipSharpness: 0.58, style: featherStyle
        });
        const fMesh = makeMesh(`covert_feather_${i + 1}`, fGeo, matFeatherMid);
        fMesh.rotation.set(-Math.PI * 0.5 - 0.02 + (rand() - 0.5) * 0.03, 0, t * 0.08);
        slot.add(fMesh);
    }

    // Inner Collar Plume Tier (5 plush velvet-toned base feathers framing the crest)
    const collarCount = 5;
    const collarHalfArc = halfArcRad * 0.62;
    for (let i = 0; i < collarCount; i++) {
        const t = (i / (collarCount - 1)) * 2 - 1;
        const absT = Math.abs(t);
        const ang = t * collarHalfArc;
        const len = L.collarBaseLen * (1.0 - absT * 0.18);
        const slot = makeGroup(`collar_plume_slot_${i + 1}`);
        slot.position.set(0, 0.024 * S, 0.010 * S - absT * 0.004 * S);
        slot.rotation.z = ang;
        crestFanOffset.add(slot);

        const fGeo = makeFeatherGeo(len, 0.044 * S, 0.008 * S, {
            segL: 4, ringPts: 6, droop: 0.014 * S, side: t <= 0 ? 'l' : 'r',
            asymmetry: 0.18, tipSharpness: 0.50, style: 'avian_organic'
        });
        const fMesh = makeMesh(`collar_plume_${i + 1}`, fGeo, matVelvet);
        fMesh.rotation.set(-Math.PI * 0.5 + 0.03, 0, t * 0.06);
        slot.add(fMesh);
    }

    // 4. Skinned Sweeping Center Accent Plume (crest_plume_pivot -> plume_1..3_bone)
    const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', crestFanOffset, [0, 0.056 * S, -0.024 * S], {
        role: 'crest_plume', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 35], z: [-20, 20] }
    }));
    const plumePts = [
        [0, 0, 0],
        [0.012 * S, 0.14 * S, -0.038 * S],
        [0.026 * S, 0.25 * S, -0.115 * S],
        [0.032 * S, 0.23 * S, -0.215 * S]
    ];
    makeSkinnedTube('crest_accent_plume', plumePts, [0.016 * S, 0.026 * S, 0.020 * S, 0.005 * S], matFeatherMid, {
        boneCount: 3, bonePrefix: 'plume', parent: crestPlumePivot,
        profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], tubularSeg: 16, radialSeg: 8
    });

    // 5. Optional Asymmetric Left Ceremonial Ribbon (hasRibbon structure knob)
    if (hasRibbon) {
        const ribOrigin = [L.innerRx * 0.58, L.bandY - 0.004 * S, -(L.innerRz * 0.84)];
        const ribbonLPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', animGroup, ribOrigin, {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 45], z: [-25, 25] }
        }));
        const ribbonPts = [
            [0, 0, 0],
            [0.028 * S, -0.075 * S, -0.036 * S],
            [0.048 * S, -0.165 * S, -0.068 * S],
            [0.036 * S, -0.245 * S, -0.095 * S]
        ];
        const ribbonRes = makeSkinnedTube('ceremonial_ribbon_l', ribbonPts, [0.018 * S, 0.024 * S, 0.028 * S, 0.022 * S], matVelvet, {
            boneCount: 3, bonePrefix: 'ribbon', parent: ribbonLPivot,
            profile: 'ribbon', aspect: 0.20, normalHint: [0, 0, 1], tubularSeg: 16, radialSeg: 8
        });
        const agletGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.014 * S, -0.016 * S], [0.006 * S, -0.036 * S], [0, -0.042 * S]
        ], 10);
        const aglet = makeMesh('ribbon_gold_aglet_l', agletGeo, matMetal);
        aglet.position.set(...ribbonRes.tipLocalPos);
        ribbonRes.tipBone.add(aglet);
    }

    // 6. Standard Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addAutoCollider(circletGroup, { name: 'col_circlet_base', type: 'box', parentNode: animGroup, layer: 'equipment', pad: 0.01 * S });
    addAutoCollider(crestFanOffset, { name: 'col_crest_fan', type: 'box', parentNode: crestFanOffset, layer: 'equipment', pad: 0.015 * S });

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