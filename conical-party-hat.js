// Asset: conical_party_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi conical party hat with scalloped ruffle brim, spiral foil ribbon, star badge, fairy lights & skinned apex streamers.
// Host-envelope-aware headgear (`hairOcclusion: 'none'`) with zeroed rest-pose plume chain and 5 distinct presets.

export const meta = {
    id: 'conical_party_hat',
    name: 'Conical Party Hat',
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
    affordances: ['equippable_head', 'festive_hat', 'swaying_ribbons'],
    sceneTags: ['hat', 'party', 'wearable', 'festive', 'holiday', 'celebration', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'confetti_festive', options: ['confetti_festive', 'royal_birthday', 'neon_rave'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        coneHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasStreamers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Confetti Festive', values: { colorway: 'confetti_festive', fitClearance: 1.0, coneHeightRatio: 1.0, hasStreamers: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Snug Cone', values: { colorway: 'confetti_festive', fitClearance: 0.9, coneHeightRatio: 0.75, hasStreamers: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Spire', values: { colorway: 'royal_birthday', fitClearance: 1.15, coneHeightRatio: 1.35, hasStreamers: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Rave Glow', values: { colorway: 'neon_rave', fitClearance: 1.05, coneHeightRatio: 1.1, hasStreamers: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Striped Cone', values: { colorway: 'royal_birthday', fitClearance: 1.0, coneHeightRatio: 1.25, hasStreamers: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['birthday_cake_tier', 'confetti_popper_wand', 'festive_bow_tie', 'party_balloon_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, makeTaperedTube,
        makeSkinnedTube, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['confetti_festive', 'royal_birthday', 'neon_rave'], 'confetti_festive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const coneHeightRatio = clamp(options.coneHeightRatio, 0.75, 1.35, 1.0);
    const hasStreamers = options.hasStreamers !== undefined ? Boolean(options.hasStreamers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, coneHeightRatio, hasStreamers, openAmount, nightMode, scale: S });

    const PALETTES = {
        confetti_festive: { cone: '#2F6FD6', liner: '#FFF6E5', ruffle: '#FFF6E5', foil: '#D4A24C', dot: '#C93B4B', ribbon: '#FF9E2C', glow: '#FF9E2C' },
        royal_birthday: { cone: '#C93B4B', liner: '#F4E5C8', ruffle: '#FFF6E5', foil: '#E2B857', dot: '#2F6FD6', ribbon: '#FFF6E5', glow: '#FFD166' },
        neon_rave: { cone: '#2A254B', liner: '#3A414A', ruffle: '#FF3B6B', foil: '#B8C4D0', dot: '#00E5FF', ribbon: '#FF3B6B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.confetti_festive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rInnerRaw = Math.max(0.118, clr.innerRx || 0.125, clr.innerRz || 0.125);
    const L = strictLayout({
        S,
        rInner: rInnerRaw * S,
        wallThick: 0.011 * S,
        rOuter: (rInnerRaw + 0.011) * S,
        rApex: 0.018 * S,
        coneH: (0.31 * coneHeightRatio + Math.max(0.03, clr.crownClearY || 0.04)) * S,
        brimY: 0.014 * S,
        rPom: 0.042 * S,
        hasStreamers,
        openAmount
    });

    const evalConeRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, y / L.coneH));
        const ease = 1 - t;
        const subtleBelly = Math.sin(t * Math.PI) * 0.008 * S;
        return L.rApex + (L.rOuter - L.rApex) * Math.pow(ease, 0.96) + subtleBelly;
    };
    const coneSlopeRad = Math.atan2(L.rOuter - L.rApex, L.coneH);

    const matCone = makeMat('mat_hat_cone', 'primary_surface', {
        color: pal.cone, roughness: 0.54, metalness: 0.03, microKind: 'cloth_fold', normalScale: 0.35
    });
    const matLiner = makeMat('mat_hat_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.86, metalness: 0.02
    });
    const matRuffle = makeMat('mat_hat_ruffle', 'cloth_accent', {
        color: pal.ruffle, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matFoil = makeMat('mat_hat_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDot = makeMat('mat_hat_dot', 'secondary_trim', {
        color: pal.dot, roughness: 0.36, metalness: 0.06
    });
    const matRibbon = makeMat('mat_hat_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.44, metalness: 0.08, microKind: 'cloth_fold', normalScale: 0.25
    });
    const matGlow = makeMat('mat_hat_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_hat_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rad * 0.56 : rad * 0.24;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2F6FD6';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YAY', cx, cy + rad * 0.04, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.confetti_festive;
        if (matByName.mat_hat_cone) matByName.mat_hat_cone.color.set(p.cone);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_ruffle) matByName.mat_hat_ruffle.color.set(p.ruffle);
        if (matByName.mat_hat_foil) matByName.mat_hat_foil.color.set(p.foil);
        if (matByName.mat_hat_dot) matByName.mat_hat_dot.color.set(p.dot);
        if (matByName.mat_hat_ribbon) matByName.mat_hat_ribbon.color.set(p.ribbon);
        if (matByName.mat_hat_glow) {
            matByName.mat_hat_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_hat_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_hat_glow, p.glow, 1.45);
        }
    });

    // Primary: Watertight double-walled conical shell with recessed inner cavity >= clr.innerRx
    const conePts = [
        [0, L.coneH - 0.036 * S],
        [L.rApex * 0.65, L.coneH - 0.042 * S],
        [L.rInner * 0.56, L.coneH * 0.45],
        [L.rInner, 0.012 * S],
        [L.rInner + L.wallThick * 0.45, 0.0],
        [L.rOuter, 0.008 * S],
        [evalConeRadiusAtY(L.coneH * 0.25), L.coneH * 0.25],
        [evalConeRadiusAtY(L.coneH * 0.52), L.coneH * 0.52],
        [evalConeRadiusAtY(L.coneH * 0.78), L.coneH * 0.78],
        [L.rApex, L.coneH],
        [L.rApex * 0.52, L.coneH + 0.007 * S],
        [0, L.coneH + 0.009 * S]
    ];
    const coneMesh = markNamedPart(makeMesh('hat_cone_shell', makeLatheProfile(conePts, 24), matCone));
    animGroup.add(coneMesh);

    // Secondary: Inner paper-cardstock rim cuff & metallic foil base trim band
    const rBandBot = evalConeRadiusAtY(0.018 * S) + 0.006 * S;
    const rBandTop = evalConeRadiusAtY(0.048 * S) + 0.006 * S;
    const foilBandPts = [
        [rBandBot - 0.008 * S, 0.018 * S],
        [rBandBot, 0.020 * S],
        [rBandTop, 0.046 * S],
        [rBandTop - 0.008 * S, 0.048 * S],
        [rBandBot - 0.008 * S, 0.018 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('hat_foil_band', makeLatheProfile(foilBandPts, 24), matFoil)));

    const linerBandPts = [
        [L.rInner - 0.002 * S, 0.004 * S],
        [L.rInner + 0.004 * S, 0.004 * S],
        [L.rInner + 0.002 * S, 0.032 * S],
        [L.rInner - 0.004 * S, 0.030 * S],
        [L.rInner - 0.002 * S, 0.004 * S]
    ];
    animGroup.add(makeMesh('hat_inner_rim_liner', makeLatheProfile(linerBandPts, 20), matLiner));

    // Secondary: Scalloped crepe-paper ruffle brim (12 puffy lobes around circumference)
    const ruffleCount = 12;
    const ruffleGroup = makeGroup('hat_brim_ruffle_group');
    for (let i = 0; i < ruffleCount; i++) {
        const ang = (i / ruffleCount) * Math.PI * 2;
        const rCenter = L.rOuter + 0.007 * S;
        const puff = makeMesh(
            `hat_brim_ruffle_${i + 1}`,
            makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: i * 17 + 5 }),
            i % 2 === 0 ? matRuffle : matRibbon
        );
        puff.position.set(Math.sin(ang) * rCenter, L.brimY + (i % 2 === 0 ? 0.002 : -0.001) * S, Math.cos(ang) * rCenter);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.14);
        ruffleGroup.add(puff);
    }
    animGroup.add(markNamedPart(ruffleGroup));

    // Secondary: Spiral ribbon wrap hugging the outer cone surface
    const spiralGeo = wrapRibbonOnSurface(
        (y) => evalConeRadiusAtY(y),
        0.042 * S,
        L.coneH * 0.88,
        { turns: 1.65, samples: 44, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, startDeg: 20, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('hat_spiral_ribbon', spiralGeo, matRibbon)));

    // Tertiary: Raised glossy vinyl polka-dots distributed 360 deg (front, sides & back_34)
    const dotSpecs = [
        [0.24, -0.55, 0.014], [0.42, 1.05, 0.013], [0.58, -1.75, 0.012],
        [0.36, 2.35, 0.014], [0.68, 0.35, 0.011], [0.54, 3.05, 0.013]
    ];
    for (let i = 0; i < dotSpecs.length; i++) {
        const [yFrac, az, rSize] = dotSpecs[i];
        const yPos = L.coneH * yFrac;
        const rSurf = evalConeRadiusAtY(yPos) - 0.002 * S;
        const dotMesh = makeMesh(
            `hat_polka_dot_${i + 1}`,
            makeSmoothBlob(rSize * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.45, seed: i * 11 + 3 }),
            i % 2 === 0 ? matDot : matFoil
        );
        dotMesh.position.set(Math.sin(az) * rSurf, yPos, Math.cos(az) * rSurf);
        dotMesh.rotation.set(-coneSlopeRad, az, 0, 'YXZ');
        animGroup.add(dotMesh);
    }

    // Tertiary: 6 localized fairy-light micro-bulbs nestled along the brim collar
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rBulbPos = L.rOuter + 0.016 * S;
        const bulb = makeMesh(
            `hat_fairy_bulb_${i + 1}`,
            makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: i * 7 + 1 }),
            matGlow,
            false
        );
        bulb.position.set(Math.sin(az) * rBulbPos, 0.032 * S, Math.cos(az) * rBulbPos);
        animGroup.add(bulb);
    }

    // Hero Asymmetry: Front-left celebration rosette badge + star rim + printed emblem decal + tails
    const badgeAz = 0.48;
    const badgeY = L.coneH * 0.34;
    const badgeSurfR = evalConeRadiusAtY(badgeY) + 0.003 * S;
    const badgeGroup = markNamedPart(makeGroup('hat_star_badge_group'));
    badgeGroup.position.set(Math.sin(badgeAz) * badgeSurfR, badgeY, Math.cos(badgeAz) * badgeSurfR);
    badgeGroup.rotation.set(-coneSlopeRad, badgeAz, 0.08, 'YXZ');

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rr = (i % 2 === 0 ? 0.040 : 0.021) * S;
        starPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const starBacking = makeMesh('hat_badge_star', makeBeveledExtrude(starPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }), matFoil);
    starBacking.position.set(0, 0, -0.005 * S);
    badgeGroup.add(starBacking);

    const discPts = [];
    const discR = 0.024 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        discPts.push([Math.cos(a) * discR, Math.sin(a) * discR]);
    }
    const badgeDisc = makeMesh('hat_badge_disc', makeBeveledExtrude(discPts, 0.008 * S, 0.0018 * S, { axis: 'z', bevelSegments: 2 }), matLiner);
    badgeDisc.position.set(0, 0, 0.002 * S);
    badgeGroup.add(badgeDisc);
    mountSurfaceDecal('hat_badge_emblem_decal', badgeDisc, matBadgeDecal, [discR * 1.72, discR * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tail = makeMesh(
            `hat_badge_tail_${idx === 0 ? 'l' : 'r'}`,
            makeTaperedTube(
                [[sgn * 0.008 * S, -0.016 * S, -0.001 * S], [sgn * 0.016 * S, -0.048 * S, 0.003 * S], [sgn * 0.022 * S, -0.072 * S, 0.001 * S]],
                [0.007 * S, 0.006 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1] }
            ),
            matDot
        );
        badgeGroup.add(tail);
    }
    animGroup.add(badgeGroup);

    // Tertiary: Brass chin-strap grommets & sculpted elastic cord loop
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const grommetPts = [
            [0.004 * S, -0.005 * S], [0.010 * S, -0.005 * S], [0.011 * S, 0.005 * S], [0.004 * S, 0.005 * S], [0.004 * S, -0.005 * S]
        ];
        const grommet = makeMesh(`hat_strap_grommet_${tag}`, makeLatheProfile(grommetPts, 12), matFoil);
        grommet.position.set(sgn * (L.rOuter + 0.002 * S), 0.026 * S, 0);
        grommet.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(grommet);
    }
    const strapPts = [
        [-(L.rOuter + 0.002 * S), 0.022 * S, 0.0],
        [-(L.rOuter + 0.012 * S), -0.042 * S, 0.014 * S],
        [-L.rOuter * 0.62, -0.105 * S, 0.026 * S],
        [0, -0.125 * S, 0.030 * S],
        [L.rOuter * 0.62, -0.105 * S, 0.026 * S],
        [L.rOuter + 0.012 * S, -0.042 * S, 0.014 * S],
        [L.rOuter + 0.002 * S, 0.022 * S, 0.0]
    ];
    animGroup.add(markNamedPart(makeMesh('hat_chin_strap', makeTaperedTube(strapPts, 0.0045 * S, 18, 6), matLiner)));

    // Primary Top Accent: Sculpted fluffy pom-pom cluster at cone apex
    const pomGroup = markNamedPart(makeGroup('hat_pom_group'));
    pomGroup.position.set(0, L.coneH + L.rPom * 0.45, 0);
    pomGroup.add(makeMesh('hat_pom_core', makeSmoothBlob(L.rPom * 0.85, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, seed: 31 }), matRuffle));
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2;
        const elev = i % 2 === 0 ? 0.25 : -0.12;
        const tuft = makeMesh(
            `hat_pom_tuft_${i + 1}`,
            makeSmoothBlob(L.rPom * 0.52, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, seed: i * 19 + 9 }),
            i % 3 === 0 ? matRibbon : matRuffle
        );
        tuft.position.set(
            Math.cos(az) * L.rPom * 0.54,
            Math.sin(elev) * L.rPom * 0.48,
            Math.sin(az) * L.rPom * 0.54
        );
        pomGroup.add(tuft);
    }
    animGroup.add(pomGroup);

    // Articulated Plume & Skinned Streamer Ribbons (structure toggle: hasStreamers)
    if (L.hasStreamers) {
        const crestPivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.coneH + L.rPom * 0.62, 0], {
            role: 'hat_plume',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] },
            idleMotion: { swayAmpDeg: 7, swayHz: 1.4 }
        }));
        const plumeHost = makeBoneOffset(crestPivot, 'plume_pose_offset', [L.openAmount * 0.22, 0, -L.openAmount * 0.26], [0, 0, 0]);

        const finialPts = [];
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = (i % 2 === 0 ? 0.026 : 0.013) * S;
            finialPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
        }
        const finialMesh = makeMesh('hat_apex_star_finial', makeBeveledExtrude(finialPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }), matGlow, false);
        finialMesh.position.set(0, 0.032 * S, 0);
        plumeHost.add(finialMesh);

        const mainRibbonPts = [
            [0, 0, 0],
            [0.032 * S, 0.042 * S, -0.025 * S],
            [0.078 * S, 0.015 * S, -0.068 * S],
            [0.105 * S, -0.055 * S, -0.102 * S],
            [0.125 * S, -0.125 * S, -0.128 * S]
        ];
        makeSkinnedTube('hat_streamer_main', mainRibbonPts, [0.012 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.006 * S], matDot, {
            boneCount: 3, bonePrefix: 'plume', parent: plumeHost, pinRoot: true,
            tubularSeg: 18, radialSeg: 6, profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0]
        });

        const altRibbonPts = [
            [0, 0, 0],
            [-0.028 * S, 0.036 * S, -0.022 * S],
            [-0.066 * S, 0.008 * S, -0.060 * S],
            [-0.088 * S, -0.048 * S, -0.095 * S]
        ];
        plumeHost.add(makeMesh(
            'hat_streamer_accent',
            makeTaperedTube(altRibbonPts, [0.010 * S, 0.012 * S, 0.010 * S, 0.005 * S], 14, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matFoil
        ));
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addCollider({
        name: 'col_hat_cone', type: 'capsule', parentNode: animGroup,
        center: [0, L.coneH * 0.5, 0], radius: L.rOuter * 0.85, height: L.coneH, axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_brim', type: 'box', parentNode: animGroup,
        center: [0, 0.022 * S, 0], halfExtents: [L.rOuter + 0.028 * S, 0.028 * S, L.rOuter + 0.028 * S], layer: 'equipment'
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