// Asset: gem_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)
// Blueprint: Double-walled royal circlet + radial spires/gems + optional velvet dome/arches + articulated wing clasps + skinned back ribbon.

export const meta = {
    id: 'gem_crown',
    name: 'Gem Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'royal_regalia', 'bloom_clasps'],
    sceneTags: ['crown', 'gem', 'royal', 'wearable', 'hat', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'frost_silver', 'obsidian_ruby'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        gemCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasVelvetCap: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Imperial Sovereign',
            values: { colorway: 'imperial_gold', fitClearance: 1.04, scale: 1.0, gemCount: 6, hasVelvetCap: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Silver Circlet',
            values: { colorway: 'frost_silver', fitClearance: 0.98, scale: 0.85, gemCount: 4, hasVelvetCap: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Monarch',
            values: { colorway: 'imperial_gold', fitClearance: 1.12, scale: 1.15, gemCount: 8, hasVelvetCap: true, openAmount: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Glow',
            values: { colorway: 'obsidian_ruby', fitClearance: 1.04, scale: 1.05, gemCount: 6, hasVelvetCap: true, openAmount: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bloomed Tiara',
            values: { colorway: 'frost_silver', fitClearance: 1.08, scale: 1.0, gemCount: 5, hasVelvetCap: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['royal_scepter', 'paladin_heraldic_cape', 'jeweled_monarch_ring', 'velvet_coronation_cushion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'frost_silver', 'obsidian_ruby'], 'imperial_gold');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const gemCount = clampInt(options.gemCount, 4, 8, 6);
    const hasVelvetCap = options.hasVelvetCap !== undefined ? Boolean(options.hasVelvetCap) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, gemCount, hasVelvetCap, openAmount, nightMode });

    const PALETTES = {
        imperial_gold: {
            metal: '#D4A24C',
            trim: '#E8C26E',
            velvet: '#8E1F32',
            liner: '#4B2A22',
            pearl: '#FFF6E5',
            gem: '#2F6FD6',
            core: '#FF3B6B'
        },
        frost_silver: {
            metal: '#B8C4D0',
            trim: '#DCE6F2',
            velvet: '#23497D',
            liner: '#2C3748',
            pearl: '#EEF5FB',
            gem: '#00B8D4',
            core: '#00E5FF'
        },
        obsidian_ruby: {
            metal: '#3A414A',
            trim: '#C9963E',
            velvet: '#4B1D3F',
            liner: '#2A1D24',
            pearl: '#E6D6C8',
            gem: '#C93B4B',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rInnerBaseX = Math.max(0.116, clr.innerRx || 0.122) * S;
    const rInnerBaseZ = Math.max(0.120, clr.innerRz || 0.126) * S;
    const rBase = Math.max(rInnerBaseX, rInnerBaseZ);

    const L = strictLayout({
        S,
        rInnerX: rInnerBaseX,
        rInnerZ: rInnerBaseZ,
        rBase,
        ovalX: rInnerBaseX / rBase,
        ovalZ: rInnerBaseZ / rBase,
        bandThick: 0.018 * S,
        bandH: 0.068 * S,
        bandBotY: -0.008 * S,
        bandTopY: 0.060 * S,
        bandMidY: 0.026 * S,
        spireH: 0.088 * S,
        spireW: 0.044 * S,
        spireThick: 0.014 * S,
        rGem: 0.017 * S,
        rCoreGem: 0.024 * S,
        rPearl: 0.011 * S,
        domeTopY: 0.158 * S,
        archTopY: 0.168 * S,
        rOrb: 0.022 * S,
        gemCount,
        hasVelvetCap: hasVelvetCap ? 1 : 0,
        openAmount
    });

    const matGold = makeMat('mat_crown_gold', 'primary_surface', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_crown_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_crown_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matLiner = makeMat('mat_crown_liner', 'secondary_trim', {
        color: pal.liner,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matPearl = makeMat('mat_crown_pearl', 'stone_mineral', {
        color: pal.pearl,
        roughness: 0.42,
        metalness: 0.06
    });
    const matGem = makeMat('mat_crown_gem', 'glass_clear', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.18,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 0.55
    });
    const matCoreGem = makeMat('mat_crown_core_gem', 'emissive_core', {
        color: pal.core,
        roughness: 0.10,
        metalness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.20,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crown_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.pearl;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.22, cy - r * 0.12);
        ctx.lineTo(cx + r * 0.56, cy);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.12);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.22, cy + r * 0.12);
        ctx.lineTo(cx - r * 0.56, cy);
        ctx.lineTo(cx - r * 0.22, cy - r * 0.12);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        if (matByName.mat_crown_gold) matByName.mat_crown_gold.color.set(p.metal);
        if (matByName.mat_crown_trim) matByName.mat_crown_trim.color.set(p.trim);
        if (matByName.mat_crown_velvet) matByName.mat_crown_velvet.color.set(p.velvet);
        if (matByName.mat_crown_liner) matByName.mat_crown_liner.color.set(p.liner);
        if (matByName.mat_crown_pearl) matByName.mat_crown_pearl.color.set(p.pearl);
        if (matByName.mat_crown_gem) {
            matByName.mat_crown_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_crown_gem, p.gem, 0.08);
            setNightEmissive(matByName.mat_crown_gem, p.gem, 0.55);
        }
        if (matByName.mat_crown_core_gem) {
            matByName.mat_crown_core_gem.color.set(p.core);
            setDayEmissive(matByName.mat_crown_core_gem, p.core, 0.20);
            setNightEmissive(matByName.mat_crown_core_gem, p.core, 1.35);
        }
    });

    const ringSeg = lodSeg(32, 20);
    const rOut = L.rBase + L.bandThick;
    const rOutFlare = rOut + 0.008 * S;
    const rIn = L.rBase + 0.004 * S;

    const circletProfile = [
        [rIn, L.bandBotY],
        [rOut - 0.002 * S, L.bandBotY],
        [rOut + 0.002 * S, L.bandBotY + 0.010 * S],
        [rOut + 0.001 * S, L.bandMidY],
        [rOutFlare, L.bandTopY - 0.008 * S],
        [rOutFlare - 0.003 * S, L.bandTopY],
        [rIn + 0.003 * S, L.bandTopY],
        [rIn, L.bandTopY - 0.006 * S],
        [rIn, L.bandBotY]
    ];
    const circletMesh = markNamedPart(makeMesh(
        'crown_circlet_body',
        makeLatheProfile(circletProfile, ringSeg, [L.ovalX, 1, L.ovalZ], 35),
        matGold
    ));
    animGroup.add(circletMesh);

    const makeTrimRing = (name, yCenter, rCenter, rTube) => {
        const pts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            pts.push([rCenter + Math.cos(a) * rTube, yCenter + Math.sin(a) * rTube]);
        }
        return makeMesh(name, makeLatheProfile(pts, ringSeg, [L.ovalX, 1, L.ovalZ], 45), matTrim);
    };
    animGroup.add(
        markNamedPart(makeTrimRing('crown_rim_lower_bead', L.bandBotY + 0.006 * S, rOut + 0.003 * S, 0.0075 * S)),
        markNamedPart(makeTrimRing('crown_rim_upper_bead', L.bandTopY - 0.005 * S, rOutFlare + 0.003 * S, 0.0070 * S))
    );

    const linerProfile = [
        [L.rBase, L.bandBotY + 0.002 * S],
        [rIn + 0.002 * S, L.bandBotY + 0.002 * S],
        [rIn + 0.002 * S, L.bandTopY - 0.006 * S],
        [L.rBase, L.bandTopY - 0.008 * S],
        [L.rBase, L.bandBotY + 0.002 * S]
    ];
    animGroup.add(markNamedPart(makeMesh(
        'crown_inner_liner',
        makeLatheProfile(linerProfile, ringSeg, [L.ovalX, 1, L.ovalZ], 40),
        matLiner
    )));

    const evalBandPoint = (ang, radialAdd, yVal) => {
        const rx = (L.rBase + radialAdd) * L.ovalX;
        const rz = (L.rBase + radialAdd) * L.ovalZ;
        return [Math.sin(ang) * rx, yVal, Math.cos(ang) * rz];
    };

    const makeSpirePts = (w, h) => [
        [-w * 0.50, 0],
        [-w * 0.34, h * 0.34],
        [-w * 0.44, h * 0.56],
        [-w * 0.16, h * 0.64],
        [0, h],
        [w * 0.16, h * 0.64],
        [w * 0.44, h * 0.56],
        [w * 0.34, h * 0.34],
        [w * 0.50, 0]
    ];

    const gemOctGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0));
    const pearlGeo = makeLatheProfile([
        [0, -L.rPearl],
        [L.rPearl * 0.72, -L.rPearl * 0.68],
        [L.rPearl, 0],
        [L.rPearl * 0.76, L.rPearl * 0.68],
        [0, L.rPearl * 1.05]
    ], lodSeg(14, 10));

    for (let i = 0; i < gemCount; i++) {
        const ang = (i / gemCount) * Math.PI * 2;
        const isHeroFront = i === 0;
        const hScale = isHeroFront ? 1.28 : (i % 2 === 0 ? 1.06 : 0.92);
        const wScale = isHeroFront ? 1.24 : 1.0;
        const spW = L.spireW * wScale;
        const spH = L.spireH * hScale;

        const spireGeo = makeBeveledExtrude(makeSpirePts(spW, spH), L.spireThick, 0.003 * S, {
            axis: 'z',
            cornerRadius: 0.004 * S,
            bevelSegments: 2
        });
        const spireMesh = makeMesh(`crown_spire_${i}`, spireGeo, matGold);
        const [sx, sy, sz] = evalBandPoint(ang, L.bandThick + 0.003 * S, L.bandTopY - 0.012 * S);
        spireMesh.position.set(sx, sy, sz);
        spireMesh.rotation.order = 'YXZ';
        spireMesh.rotation.set(0.18, ang, 0);
        if (isHeroFront) markNamedPart(spireMesh);
        animGroup.add(spireMesh);

        const pearlMesh = makeMesh(`crown_spire_pearl_${i}`, pearlGeo, matPearl);
        const tipDist = spH + L.rPearl * 0.55;
        const tipOff = Math.sin(0.18) * tipDist;
        const tipY = sy + Math.cos(0.18) * tipDist;
        pearlMesh.position.set(sx + Math.sin(ang) * tipOff, tipY, sz + Math.cos(ang) * tipOff);
        animGroup.add(pearlMesh);

        const [bx, by, bz] = evalBandPoint(ang, L.bandThick + 0.005 * S, L.bandMidY);
        const bezelW = (isHeroFront ? 0.044 : 0.032) * S;
        const bezelH = (isHeroFront ? 0.046 : 0.034) * S;
        const bezelMesh = makeMesh(
            `crown_bezel_${i}`,
            makeRoundedBox(bezelW, bezelH, 0.014 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        bezelMesh.position.set(bx, by, bz);
        bezelMesh.rotation.y = ang;
        animGroup.add(bezelMesh);

        if (isHeroFront) {
            const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [bx, by, bz + 0.007 * S], {
                role: 'energy_core',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
            }));
            const coreGem = markNamedPart(makeMesh('crown_hero_gem', coreGemGeo, matCoreGem, false));
            coreGem.scale.set(0.86, 1.15, 0.55);
            corePivot.add(coreGem);
        } else {
            const gemMesh = makeMesh(`crown_gem_${i}`, gemOctGeo, matGem, false);
            const [gx, gy, gz] = evalBandPoint(ang, L.bandThick + 0.011 * S, L.bandMidY);
            gemMesh.position.set(gx, gy, gz);
            gemMesh.rotation.y = ang;
            gemMesh.scale.set(0.84, 1.08, 0.52);
            animGroup.add(gemMesh);
        }

        const midAng = ang + Math.PI / gemCount;
        const [rx, ry, rz] = evalBandPoint(midAng, L.bandThick + 0.006 * S, L.bandMidY);
        const rivetMesh = makeMesh(`crown_rivet_${i}`, pearlGeo, matTrim);
        rivetMesh.position.set(rx, ry, rz);
        rivetMesh.scale.setScalar(0.58);
        animGroup.add(rivetMesh);
    }

    if (hasVelvetCap) {
        const rCap = L.rBase + 0.008 * S;
        const domeProfile = [
            [0, L.bandMidY],
            [rCap * 0.94, L.bandMidY],
            [rCap * 0.99, L.bandTopY + 0.010 * S],
            [rCap * 0.94, L.bandTopY + 0.044 * S],
            [rCap * 0.70, L.domeTopY - 0.018 * S],
            [rCap * 0.34, L.domeTopY - 0.004 * S],
            [0, L.domeTopY]
        ];
        const velvetDome = markNamedPart(makeMesh(
            'crown_velvet_dome',
            makeLatheProfile(domeProfile, ringSeg, [L.ovalX, 1, L.ovalZ], 50),
            matVelvet
        ));
        animGroup.add(velvetDome);

        for (let aIdx = 0; aIdx < 4; aIdx++) {
            const ang = (aIdx * Math.PI) * 0.5;
            const p0 = evalBandPoint(ang, L.bandThick * 0.55, L.bandTopY - 0.008 * S);
            const p1 = evalBandPoint(ang, L.bandThick * 0.85, L.bandTopY + 0.046 * S);
            const p2 = evalBandPoint(ang, -L.rBase * 0.28, L.archTopY - 0.014 * S);
            const p3 = [0, L.archTopY, 0];
            const archGeo = makeTaperedTube([p0, p1, p2, p3], [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, {
                profile: 'd_trim',
                aspect: 1.35
            });
            const archMesh = makeMesh(`crown_arch_${aIdx}`, archGeo, matTrim);
            if (aIdx === 0) markNamedPart(archMesh);
            animGroup.add(archMesh);
        }

        const hubProfile = [
            [0, L.archTopY - 0.008 * S],
            [0.028 * S, L.archTopY - 0.006 * S],
            [0.032 * S, L.archTopY + 0.004 * S],
            [0.022 * S, L.archTopY + 0.012 * S],
            [0, L.archTopY + 0.012 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('crown_arch_hub', makeLatheProfile(hubProfile, lodSeg(18, 12)), matGold)));

        const orbCenterY = L.archTopY + 0.008 * S + L.rOrb;
        const orbProfile = [
            [0, orbCenterY - L.rOrb],
            [L.rOrb * 0.78, orbCenterY - L.rOrb * 0.65],
            [L.rOrb, orbCenterY],
            [L.rOrb * 0.78, orbCenterY + L.rOrb * 0.65],
            [0, orbCenterY + L.rOrb]
        ];
        animGroup.add(markNamedPart(makeMesh('crown_finial_orb', makeLatheProfile(orbProfile, lodSeg(20, 12)), matGold)));

        const crossW = 0.038 * S;
        const crossH = 0.044 * S;
        const crossPts = [
            [-crossW * 0.16, 0],
            [-crossW * 0.16, crossH * 0.42],
            [-crossW * 0.50, crossH * 0.42],
            [-crossW * 0.50, crossH * 0.68],
            [-crossW * 0.16, crossH * 0.68],
            [-crossW * 0.16, crossH],
            [crossW * 0.16, crossH],
            [crossW * 0.16, crossH * 0.68],
            [crossW * 0.50, crossH * 0.68],
            [crossW * 0.50, crossH * 0.42],
            [crossW * 0.16, crossH * 0.42],
            [crossW * 0.16, 0]
        ];
        const finialCross = markNamedPart(makeMesh(
            'crown_finial_cross',
            makeBeveledExtrude(crossPts, 0.009 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }),
            matTrim
        ));
        finialCross.position.set(0, orbCenterY + L.rOrb - 0.006 * S, 0);
        animGroup.add(finialCross);

        const apexGem = makeMesh('crown_apex_gem', gemOctGeo, matCoreGem, false);
        apexGem.position.set(0, orbCenterY + L.rOrb + crossH * 0.50, 0.006 * S);
        apexGem.scale.set(0.45, 0.45, 0.35);
        animGroup.add(apexGem);
    }

    const wingClaspPts = [
        [0, -0.012 * S],
        [0.022 * S, -0.022 * S],
        [0.056 * S, 0.004 * S],
        [0.070 * S, 0.034 * S],
        [0.044 * S, 0.048 * S],
        [0.018 * S, 0.024 * S],
        [0, 0.014 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const [cx, cy, cz] = evalBandPoint(sgn * Math.PI * 0.5, L.bandThick + 0.002 * S, L.bandMidY + 0.004 * S);
        const claspPivot = markNamedPart(mountPivotAtLocal(`wing_clasp_${side}_pivot`, animGroup, [cx, cy, cz], {
            role: 'wing_clasp',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-45, 5] } : { z: [-5, 45] },
            defaultOpenRatio: openAmount
        }));
        const bloomRad = sgn * (-openAmount * 0.62);
        const claspOff = makeOffsetGroup(claspPivot, `wing_clasp_${side}_offset`, { rot: [0, 0, bloomRad] });

        const mirroredPts = sgn > 0 ? wingClaspPts : wingClaspPts.map(([px, py]) => [-px, py]).reverse();
        const claspWing = makeMesh(
            `crown_clasp_wing_${side}`,
            makeBeveledExtrude(mirroredPts, 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }),
            matTrim
        );
        const trunnion = makeMesh(
            `crown_clasp_trunnion_${side}`,
            makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGold
        );
        const dropGem = makeMesh(`crown_clasp_gem_${side}`, gemOctGeo, matGem, false);
        dropGem.position.set(sgn * 0.036 * S, 0.012 * S, 0.007 * S);
        dropGem.scale.set(0.56, 0.72, 0.42);
        claspOff.add(trunnion, claspWing, dropGem);
    }

    const [bkX, bkY, bkZ] = evalBandPoint(Math.PI, L.bandThick + 0.004 * S, L.bandMidY);
    const backClasp = markNamedPart(makeMesh(
        'crown_back_clasp',
        makeRoundedBox(0.048 * S, 0.048 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matTrim
    ));
    backClasp.position.set(bkX, bkY, bkZ);
    animGroup.add(backClasp);

    mountSurfaceDecal('crown_back_crest_decal', backClasp, matCrestDecal, [0.038 * S, 0.038 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [bkX + 0.014 * S, bkY - 0.014 * S, bkZ - 0.004 * S], {
        role: 'ribbon_tassel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-15, 45], z: [-25, 25] }
    }));
    const ribbonRig = makeSkinnedTube(
        'crown_royal_ribbon',
        [
            [0, 0, 0],
            [0.012 * S, -0.042 * S, -0.018 * S],
            [0.020 * S, -0.092 * S, -0.032 * S],
            [0.028 * S, -0.140 * S, -0.040 * S]
        ],
        [0.013 * S, 0.015 * S, 0.018 * S, 0.020 * S],
        matVelvet,
        {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 0.35,
            normalHint: [0, 0, -1]
        }
    );
    const aglet = makeMesh('crown_ribbon_aglet', makeRoundedBox(0.026 * S, 0.014 * S, 0.009 * S, 0.003 * S, 2, 2.3), matTrim);
    aglet.position.set(...ribbonRig.tipLocalPos);
    ribbonRig.tipBone.add(aglet);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    const totalH = hasVelvetCap ? (L.archTopY + L.rOrb * 2 + 0.044 * S) : (L.bandTopY + L.spireH * 1.28);
    addCollider({
        name: 'col_crown_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.bandBotY + totalH) * 0.5, 0],
        halfExtents: [L.rInnerX + L.bandThick + 0.04 * S, (totalH - L.bandBotY) * 0.5, L.rInnerZ + L.bandThick + 0.02 * S],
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