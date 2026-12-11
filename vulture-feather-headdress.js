// Asset: vulture_feather_headdress | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Ceremonial desert vulture-crest feather headdress with host-envelope clearance, fanned plumage, and skinned king plume & bone tassels.
export const meta = {
    id: 'vulture_feather_headdress',
    name: 'Vulture Feather Headdress',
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
    affordances: ['equippable_head', 'ceremonial_plume', 'fanned_crest'],
    sceneTags: ['hat', 'headdress', 'feather', 'vulture', 'shaman', 'desert', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_shaman', options: ['desert_shaman', 'obsidian_carrion', 'sun_priest'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 1.0, max: 1.2, step: 0.05 },
        featherPairs: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasSideTassels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Desert Shaman',
            values: { colorway: 'desert_shaman', fitClearance: 1.05, featherPairs: 6, openAmount: 0.2, hasSideTassels: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Circlet',
            values: { colorway: 'desert_shaman', fitClearance: 1.0, featherPairs: 4, openAmount: 0.0, hasSideTassels: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Sun Chieftain',
            values: { colorway: 'sun_priest', fitClearance: 1.15, featherPairs: 8, openAmount: 0.8, hasSideTassels: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Carrion Ritual Night',
            values: { colorway: 'obsidian_carrion', fitClearance: 1.05, featherPairs: 7, openAmount: 0.4, hasSideTassels: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fanned War Crest',
            values: { colorway: 'obsidian_carrion', fitClearance: 1.1, featherPairs: 6, openAmount: 1.0, hasSideTassels: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_shaman_staff', 'bone_talon_pauldron', 'vulture_wing_cloak', 'nomad_sun_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeFeatherGeo, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_shaman', 'obsidian_carrion', 'sun_priest'], 'desert_shaman');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.2, 1.05);
    const featherPairs = clampInt(options.featherPairs, 4, 8, 6);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasSideTassels = options.hasSideTassels !== undefined ? Boolean(options.hasSideTassels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, featherPairs, openAmount, hasSideTassels, nightMode, scale: S });

    const PALETTES = {
        desert_shaman: {
            leather: '#6E4726',
            featherPrimary: '#3A3532',
            featherCovert: '#7A6450',
            featherTip: '#D8C7AE',
            bone: '#E9DEC8',
            brass: '#D4A24C',
            core: '#FF9E2C'
        },
        obsidian_carrion: {
            leather: '#3E2B24',
            featherPrimary: '#24272E',
            featherCovert: '#524954',
            featherTip: '#8E434E',
            bone: '#DDD6C9',
            brass: '#A68C69',
            core: '#FF3B6B'
        },
        sun_priest: {
            leather: '#8C4A2B',
            featherPrimary: '#4A3326',
            featherCovert: '#C96838',
            featherTip: '#F5DFA4',
            bone: '#F3EBDC',
            brass: '#E2B44F',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_shaman;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const L = strictLayout({
        S,
        rBandX: Math.max(0.22 * S, (clr.innerRx || 0.225) * S),
        rBandZ: Math.max(0.23 * S, (clr.innerRz || 0.235) * S),
        bandH: 0.068 * S,
        bandThick: 0.020 * S,
        bandBaseY: 0.008 * S,
        rCord: 0.0085 * S,
        featherLenBase: 0.34 * S,
        featherWidthBase: 0.068 * S,
        covertLenBase: 0.17 * S,
        rEye: 0.013 * S,
        rBead: 0.014 * S,
        rClasp: 0.034 * S,
        rRing: 0.018 * S,
        tasselLen: 0.24 * S
    });

    const matLeather = makeMat('mat_headdress_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_headdress_liner', 'secondary_trim', {
        color: '#2B201A', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherPrimary = makeMat('mat_feather_primary', 'cloth_accent', {
        color: pal.featherPrimary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherCovert = makeMat('mat_feather_covert', 'secondary_trim', {
        color: pal.featherCovert, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: pal.featherTip, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_vulture_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_headdress_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCore = makeMat('mat_ritual_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRearMedallionDecal = makeCanvasDecal('mat_rear_sun_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.028;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.30);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.16);
        ctx.lineTo(cx, cy + r * 0.06);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.16);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.38,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_shaman;
        if (matByName.mat_headdress_leather) matByName.mat_headdress_leather.color.set(p.leather);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.featherPrimary);
        if (matByName.mat_feather_covert) matByName.mat_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.featherTip);
        if (matByName.mat_vulture_bone) matByName.mat_vulture_bone.color.set(p.bone);
        if (matByName.mat_headdress_brass) matByName.mat_headdress_brass.color.set(p.brass);
        if (matByName.mat_ritual_gem) {
            matByName.mat_ritual_gem.color.set(p.core);
            setDayEmissive(matByName.mat_ritual_gem, p.core, 0.22);
            setNightEmissive(matByName.mat_ritual_gem, p.core, 1.45);
        }
        if (matByName.mat_rear_sun_decal) {
            setDayEmissive(matByName.mat_rear_sun_decal, p.core, 0.08);
            setNightEmissive(matByName.mat_rear_sun_decal, p.core, 0.65);
        }
    });

    // Helper closure for elliptical band perimeter points (az = 0 is +Z front)
    const evalBandPos = (az, rExtra, yVal) => [
        Math.sin(az) * (L.rBandX + rExtra),
        yVal,
        Math.cos(az) * (L.rBandZ + rExtra)
    ];

    // 1. Primary Conformed Elliptical Leather Browband + Inner Suede Liner + Braided Cords
    const bandSegs = 28;
    const bandPath = [];
    const linerPath = [];
    const cordTopPath = [];
    const cordBotPath = [];
    const yMid = L.bandBaseY + L.bandH * 0.5;
    for (let i = 0; i < bandSegs; i++) {
        const az = (i / bandSegs) * Math.PI * 2;
        const frontArchY = Math.max(0, Math.cos(az)) * 0.014 * S;
        bandPath.push(evalBandPos(az, L.bandThick * 0.55, yMid + frontArchY));
        linerPath.push(evalBandPos(az, L.bandThick * 0.14, yMid + frontArchY * 0.7));
        cordTopPath.push(evalBandPos(az, L.bandThick * 1.15, L.bandBaseY + L.bandH * 0.88 + frontArchY));
        cordBotPath.push(evalBandPos(az, L.bandThick * 1.15, L.bandBaseY + L.bandH * 0.12 + frontArchY * 0.6));
    }

    const browBand = markNamedPart(makeMesh(
        'headdress_browband',
        makeLoftSurface(bandPath, [
            { t: 0, profile: 'rect', scaleX: L.bandThick * 0.92, scaleY: L.bandH },
            { t: 1, profile: 'rect', scaleX: L.bandThick * 0.92, scaleY: L.bandH }
        ], { closed: true, tubularSeg: bandSegs, radialSeg: 10, normalHint: [0, 1, 0] }),
        matLeather
    ));
    const innerLiner = makeMesh(
        'headdress_inner_liner',
        makeLoftSurface(linerPath, [
            { t: 0, profile: 'rect', scaleX: L.bandThick * 0.28, scaleY: L.bandH * 0.82 },
            { t: 1, profile: 'rect', scaleX: L.bandThick * 0.28, scaleY: L.bandH * 0.82 }
        ], { closed: true, tubularSeg: bandSegs, radialSeg: 8, normalHint: [0, 1, 0] }),
        matLiner
    );
    const topCord = makeMesh('browband_cord_top', makeTaperedTube(cordTopPath, L.rCord, bandSegs, 8, { closed: true }), matBrass);
    const botCord = makeMesh('browband_cord_bot', makeTaperedTube(cordBotPath, L.rCord * 0.92, bandSegs, 8, { closed: true }), matLeather);
    animGroup.add(browBand, innerLiner, topCord, botCord);

    // Chunky decorative brass studs around the browband
    for (let i = 0; i < 10; i++) {
        const az = ((i + 0.5) / 10) * Math.PI * 2;
        if (Math.abs(Math.sin(az)) < 0.22 && Math.cos(az) > 0.7) continue;
        const p = evalBandPos(az, L.bandThick * 1.12, yMid + Math.max(0, Math.cos(az)) * 0.012 * S);
        const stud = makeMesh(`browband_stud_${i}`, makeLatheProfile([
            [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.012 * S, 0.003 * S], [0.007 * S, 0.009 * S], [0, 0.010 * S]
        ], 8), matBrass);
        stud.position.set(p[0], p[1], p[2]);
        stud.rotation.order = 'YXZ';
        stud.rotation.set(Math.PI * 0.5, az, 0);
        animGroup.add(stud);
    }

    // 2. Hero Front Centerpiece — Sculpted Vulture Skull & Hooked Beak Emblem (+Z)
    const skullGroup = markNamedPart(makeGroup('vulture_skull_emblem'));
    skullGroup.position.set(0, yMid + 0.022 * S, L.rBandZ + L.bandThick * 0.92);
    animGroup.add(skullGroup);

    const skullBacking = makeMesh('vulture_crest_plate', makeRoundedBox(0.115 * S, 0.092 * S, 0.032 * S, 0.014 * S, 2, 2.5), matBrass);
    skullBacking.position.set(0, 0, -0.008 * S);
    const cranium = makeMesh('vulture_cranium', makeSmoothBlob(0.044 * S, {
        wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.4, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.08, seed: 17
    }), matBone);
    cranium.position.set(0, 0.010 * S, 0.016 * S);

    const browBridge = makeMesh('vulture_brow_ridge', makeRoundedBox(0.088 * S, 0.024 * S, 0.042 * S, 0.009 * S, 2, 2.4), matBone);
    browBridge.position.set(0, 0.024 * S, 0.026 * S);
    browBridge.rotation.x = 0.18;

    const beakGeo = makeTaperedTube([
        [0, 0.004 * S, 0.026 * S],
        [0, 0.002 * S, 0.064 * S],
        [0, -0.016 * S, 0.090 * S],
        [0, -0.044 * S, 0.084 * S]
    ], [0.022 * S, 0.017 * S, 0.011 * S, 0.003 * S], 12, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
    const beakMesh = markNamedPart(makeMesh('vulture_hooked_beak', beakGeo, matBone));

    const beakBand = makeMesh('vulture_beak_wrap', makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0], [0.022 * S, 0.008 * S], [0, 0.008 * S]
    ], 10), matBrass);
    beakBand.position.set(0, 0.003 * S, 0.044 * S);
    beakBand.rotation.x = Math.PI * 0.5;
    skullGroup.add(skullBacking, cranium, browBridge, beakMesh, beakBand);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bezel = makeMesh(`vulture_eye_bezel_${tag}`, makeLatheProfile([
            [0, -0.005 * S], [L.rEye * 1.28, -0.005 * S], [L.rEye * 1.32, 0.004 * S], [L.rEye * 0.9, 0.007 * S], [0, 0.006 * S]
        ], 10), matBrass);
        bezel.position.set(sgn * 0.028 * S, 0.012 * S, 0.042 * S);
        bezel.rotation.set(Math.PI * 0.45, sgn * 0.34, 0);

        const gem = makeMesh(`vulture_eye_gem_${tag}`, makeFaceted(new THREE.OctahedronGeometry(L.rEye * 0.85, 0)), matCore, false);
        gem.position.set(sgn * 0.029 * S, 0.012 * S, 0.046 * S);
        gem.rotation.y = idx * 0.4;
        skullGroup.add(bezel, gem);
    }

    // 3. Articulated Center King Plume (crest_plume_pivot -> plume_1..3_bone via makeSkinnedTube)
    const crestPlumePivot = markNamedPart(mountPivotAtLocal(
        'crest_plume_pivot',
        animGroup,
        [0, L.bandBaseY + L.bandH * 0.92, L.rBandZ + L.bandThick * 0.45],
        {
            role: 'plume_sway',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 22], z: [-22, 22] }
        }
    ));
    const crestPlumeOffset = makeOffsetGroup(crestPlumePivot, 'crest_plume_offset', [-openAmount * 0.22, 0, 0]);
    const kingQuillSocket = makeMesh('king_plume_socket', makeLatheProfile([
        [0, -0.018 * S], [0.020 * S, -0.018 * S], [0.024 * S, 0.008 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 10), matBrass);
    crestPlumeOffset.add(kingQuillSocket);

    const plumeRes = makeSkinnedTube('vulture_king_plume', [
        [0, -0.005 * S, 0],
        [0, 0.13 * S, 0.02 * S],
        [0, 0.28 * S, -0.02 * S],
        [0, 0.40 * S, -0.10 * S],
        [0, 0.44 * S, -0.18 * S]
    ], [0.012 * S, 0.024 * S, 0.026 * S, 0.018 * S, 0.004 * S], matFeatherTip, {
        parent: crestPlumeOffset,
        boneCount: 3,
        bonePrefix: 'plume',
        pinRoot: true,
        profile: 'ribbon',
        aspect: 0.36,
        normalHint: [0, 0, 1],
        tubularSeg: 14,
        radialSeg: 8
    });
    const plumeTipBead = makeMesh('king_plume_tip_bead', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
    plumeTipBead.position.set(plumeRes.tipLocalPos[0], plumeRes.tipLocalPos[1], plumeRes.tipLocalPos[2]);
    plumeRes.tipBone.add(plumeTipBead);

    // 4. Articulated Left/Right Fanned Vulture Feather Arcs + Staggered Downy Coverts
    const quillSocketGeo = makeLatheProfile([
        [0, -0.014 * S], [0.013 * S, -0.014 * S], [0.015 * S, 0.006 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
    ], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fanPivot = markNamedPart(mountPivotAtLocal(
            `crest_fan_${side}_pivot`,
            animGroup,
            [sgn * L.rBandX * 0.72, L.bandBaseY + L.bandH * 0.75, 0],
            {
                role: 'feather_fan',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-18, 26] } : { z: [-26, 18] }
            }
        ));
        const fanOffset = makeOffsetGroup(fanPivot, `crest_fan_${side}_offset`, [0, 0, -sgn * openAmount * 0.22]);

        for (let i = 0; i < featherPairs; i++) {
            const frac = featherPairs > 1 ? i / (featherPairs - 1) : 0;
            const az = sgn * (0.24 + frac * 1.92);
            const pWorld = evalBandPos(az, L.bandThick * 0.62, L.bandBaseY + L.bandH * 0.76);
            const localX = pWorld[0] - sgn * L.rBandX * 0.72;
            const localY = pWorld[1] - (L.bandBaseY + L.bandH * 0.75);
            const localZ = pWorld[2];

            const lenScale = 1.06 - frac * 0.34;
            const fLen = L.featherLenBase * lenScale;
            const fWid = L.featherWidthBase * (1.0 - frac * 0.22);
            const isAccent = (side === 'r' && i === 1) || (i === 0);
            const fMat = isAccent ? matFeatherTip : matFeatherPrimary;

            const microJitter = (rand() - 0.5) * 0.07;
            const pitchUp = 1.12 - frac * 0.32 - openAmount * 0.16 + microJitter;
            const featherGeo = makeFeatherGeo(fLen, fWid, 0.0075 * S, {
                segL: 5,
                ringPts: 6,
                droop: 0.036 * S * lenScale,
                curveX: sgn * 0.014 * S,
                side,
                asymmetry: 0.28,
                tipSharpness: 0.76,
                style: 'avian_organic'
            });

            const fMesh = makeMesh(`vulture_feather_${side}_${i + 1}`, featherGeo, fMat);
            fMesh.position.set(localX, localY - 0.008 * S, localZ);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.set(-pitchUp, az, sgn * (0.06 + frac * 0.08) + microJitter * 0.5);
            fanOffset.add(fMesh);

            const qCollar = makeMesh(`feather_quill_${side}_${i + 1}`, quillSocketGeo, i % 2 === 0 ? matBone : matBrass);
            qCollar.position.set(localX, localY, localZ);
            qCollar.rotation.order = 'YXZ';
            qCollar.rotation.set(Math.PI * 0.5 - pitchUp, az, 0);
            fanOffset.add(qCollar);

            // Staggered inner covert feather (offset outward by 0.012*S to avoid Z-fighting)
            if (i < featherPairs - 1) {
                const covAz = az + sgn * 0.12;
                const pCov = evalBandPos(covAz, L.bandThick * 0.96, L.bandBaseY + L.bandH * 0.62);
                const covLen = L.covertLenBase * (1.05 - frac * 0.22);
                const covGeo = makeFeatherGeo(covLen, L.featherWidthBase * 0.74, 0.006 * S, {
                    segL: 4, ringPts: 6, droop: 0.022 * S, side, asymmetry: 0.22, style: 'avian_organic'
                });
                const covMesh = makeMesh(`vulture_covert_${side}_${i + 1}`, covGeo, matFeatherCovert);
                covMesh.position.set(
                    pCov[0] - sgn * L.rBandX * 0.72,
                    pCov[1] - (L.bandBaseY + L.bandH * 0.75),
                    pCov[2]
                );
                covMesh.rotation.order = 'YXZ';
                covMesh.rotation.set(-(0.86 - frac * 0.22 - openAmount * 0.12), covAz, sgn * 0.05);
                fanOffset.add(covMesh);
            }
        }
    }

    // 5. Rear Tail-Covert Feathers & Bronze Ritual Sun Clasp (-Z Back-3/4 Polish)
    for (const [idx, azOff] of [-0.34, 0, 0.34].entries()) {
        const az = Math.PI + azOff;
        const pRear = evalBandPos(az, L.bandThick * 0.58, L.bandBaseY + L.bandH * 0.72);
        const rLen = L.featherLenBase * (idx === 1 ? 0.64 : 0.56);
        const rearFeather = makeMesh(
            `vulture_rear_feather_${idx + 1}`,
            makeFeatherGeo(rLen, L.featherWidthBase * 0.82, 0.0065 * S, {
                segL: 5, ringPts: 6, droop: 0.028 * S, side: idx === 0 ? 'r' : 'l', style: 'avian_organic'
            }),
            idx === 1 ? matFeatherCovert : matFeatherPrimary
        );
        rearFeather.position.set(pRear[0], pRear[1] - 0.006 * S, pRear[2]);
        rearFeather.rotation.order = 'YXZ';
        rearFeather.rotation.set(-0.78, az, 0);
        animGroup.add(rearFeather);
    }

    const rearClasp = markNamedPart(makeMesh('rear_ritual_clasp', makeLatheProfile([
        [0, -0.012 * S], [L.rClasp, -0.012 * S], [L.rClasp * 1.04, 0.004 * S], [L.rClasp * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 16), matBrass));
    rearClasp.position.set(0, yMid, -(L.rBandZ + L.bandThick * 0.98));
    rearClasp.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearClasp);

    mountSurfaceDecal('rear_sun_medallion_decal', rearClasp, matRearMedallionDecal, [L.rClasp * 1.72, L.rClasp * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tieStrap = makeMesh(`rear_tie_strap_${tag}`, makeTaperedTube([
            [sgn * 0.014 * S, yMid - 0.008 * S, -(L.rBandZ + L.bandThick * 1.05)],
            [sgn * 0.028 * S, yMid - 0.075 * S, -(L.rBandZ + L.bandThick * 1.45)],
            [sgn * 0.036 * S, yMid - 0.145 * S, -(L.rBandZ + L.bandThick * 1.85)]
        ], [0.009 * S, 0.008 * S, 0.006 * S], 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] }), matLeather);
        animGroup.add(tieStrap);
    }

    // 6. Optional Articulated Side Tassels & Asymmetric Left-Temple Bone Talon Charm
    if (hasSideTassels) {
        const beadGeo = makeLatheProfile([
            [0, -L.rBead], [L.rBead * 0.72, -L.rBead * 0.72], [L.rBead, 0], [L.rBead * 0.72, L.rBead * 0.72], [0, L.rBead]
        ], 10);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ringX = sgn * (L.rBandX + L.bandThick * 1.18);
            const ringY = L.bandBaseY + 0.008 * S;
            const ringZ = 0.02 * S;

            const templeRing = makeMesh(`temple_ring_${side}`, makeTaperedTube([
                [0, L.rRing, 0], [0, 0, L.rRing], [0, -L.rRing, 0], [0, 0, -L.rRing]
            ], 0.0048 * S, 12, 6, { closed: true }), matBrass);
            templeRing.position.set(ringX, ringY, ringZ);
            animGroup.add(templeRing);

            const tasselPivot = markNamedPart(mountPivotAtLocal(
                `tassel_${side}_pivot`,
                animGroup,
                [ringX + sgn * 0.012 * S, ringY - L.rRing * 0.65, ringZ],
                {
                    role: 'tassel_sway',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['x', 'z'],
                    limitsDeg: side === 'l' ? { x: [-22, 22], z: [-10, 28] } : { x: [-22, 22], z: [-28, 10] }
                }
            ));
            const tasselOffset = makeOffsetGroup(tasselPivot, `tassel_${side}_offset`, [0, 0, sgn * (0.08 + openAmount * 0.06)]);

            const cordRes = makeSkinnedTube(`tassel_cord_${side}`, [
                [0, 0.006 * S, 0],
                [sgn * 0.008 * S, -L.tasselLen * 0.42, 0.004 * S],
                [sgn * 0.014 * S, -L.tasselLen * 0.85, 0.008 * S]
            ], [0.0055 * S, 0.005 * S, 0.0045 * S], matLeather, {
                parent: tasselOffset,
                boneCount: 2,
                bonePrefix: `tassel_${side}`,
                pinRoot: true,
                tubularSeg: 10,
                radialSeg: 6
            });

            const beadTop = makeMesh(`tassel_bead_top_${side}`, beadGeo, matBone);
            beadTop.position.set(sgn * 0.004 * S, -L.tasselLen * 0.24, 0.002 * S);
            const beadBot = makeMesh(`tassel_bead_bot_${side}`, beadGeo, side === 'l' ? matCore : matBrass, false);
            beadBot.position.set(sgn * 0.009 * S, -L.tasselLen * 0.56, 0.005 * S);
            beadBot.scale.setScalar(0.86);
            tasselOffset.add(beadTop, beadBot);

            const tipFeather = makeMesh(
                `tassel_feather_${side}`,
                makeFeatherGeo(0.11 * S, 0.032 * S, 0.005 * S, {
                    segL: 4, ringPts: 6, droop: 0.010 * S, side, style: 'avian_organic'
                }),
                matFeatherTip
            );
            tipFeather.position.set(cordRes.tipLocalPos[0], cordRes.tipLocalPos[1] + 0.01 * S, cordRes.tipLocalPos[2]);
            tipFeather.rotation.x = Math.PI * 0.5;
            cordRes.tipBone.add(tipFeather);

            // Asymmetric Hero Accent: Carved Bone Talon Charm on Left Temple (+X)
            if (side === 'l') {
                const talonCharm = markNamedPart(makeMesh('asymmetric_talon_charm', makeTaperedTube([
                    [0.012 * S, -0.025 * S, 0.022 * S],
                    [0.022 * S, -0.068 * S, 0.038 * S],
                    [0.016 * S, -0.102 * S, 0.024 * S]
                ], [0.011 * S, 0.008 * S, 0.0025 * S], 10, 7), matBone));
                const talonCap = makeMesh('talon_charm_cap', makeLatheProfile([
                    [0, -0.008 * S], [0.013 * S, -0.008 * S], [0.013 * S, 0.008 * S], [0, 0.008 * S]
                ], 8), matBrass);
                talonCap.position.set(0.012 * S, -0.022 * S, 0.022 * S);
                tasselOffset.add(talonCharm, talonCap);
            }
        }
    }

    // 7. Standard Wearable Socket & Analytical Equipment Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_headdress_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, yMid, 0],
        halfExtents: [L.rBandX + L.bandThick * 1.4, L.bandH * 0.75, L.rBandZ + L.bandThick * 1.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_headdress_plume_fan',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandBaseY + L.bandH + L.featherLenBase * 0.45, 0],
        halfExtents: [L.rBandX + L.featherLenBase * (0.42 + openAmount * 0.25), L.featherLenBase * 0.55, L.rBandZ + L.featherLenBase * 0.35],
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