// Asset: arctic_snow_igloo | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Vinyl-chibi arctic snow igloo diorama with stepped ice-block dome, vaulted tunnel, warm hearth glow & asymmetric camp gear.

export const meta = {
    id: 'arctic_snow_igloo',
    name: 'Arctic Snow Igloo',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'igloo', 'arctic', 'snow', 'winter', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_blue', options: ['frost_blue', 'aurora_ice', 'glacier_warm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.15 },
        tunnelLength: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Blue Igloo', values: { colorway: 'frost_blue', accentColor: '', domeRadius: 1.95, tunnelLength: 1.25, hasCampGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'glacier_warm', accentColor: '', domeRadius: 1.65, tunnelLength: 0.95, hasCampGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Polar Lodge', values: { colorway: 'aurora_ice', accentColor: '', domeRadius: 2.25, tunnelLength: 1.55, hasCampGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Hearth Night', values: { colorway: 'aurora_ice', accentColor: '#FF9E2C', domeRadius: 1.95, tunnelLength: 1.40, hasCampGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Dome Shelter', values: { colorway: 'glacier_warm', accentColor: '#00E5FF', domeRadius: 2.10, tunnelLength: 1.10, hasCampGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_wooden_sled', 'arctic_ice_lantern_post', 'arctic_pine_tree', 'arctic_campfire_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_blue', 'aurora_ice', 'glacier_warm'], 'frost_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.65, 2.25, 1.95);
    const tunnelLength = clamp(options.tunnelLength, 0.95, 1.55, 1.25);
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, tunnelLength, hasCampGear, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frost_blue: { snow: '#EEF5FB', ice: '#CBE6F8', seam: '#93BDD9', rock: '#697A8C', timber: '#865B38', cloth: '#C24640', brass: '#D4A24C', glow: '#FF9E2C' },
        aurora_ice: { snow: '#E9F4FA', ice: '#B2E4F4', seam: '#7AAFC9', rock: '#5A6D82', timber: '#734F34', cloth: '#3A7CA5', brass: '#CFA45A', glow: '#FFAD3B' },
        glacier_warm: { snow: '#F3F5F7', ice: '#D6E8F2', seam: '#A0BCCD', rock: '#727C85', timber: '#9A6B40', cloth: '#B85A3A', brass: '#D8A852', glow: '#FF962E' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const tLen = tunnelLength * S;
    const L = strictLayout({
        S,
        rDome,
        domeH: rDome * 0.96,
        plinthH: 0.28 * S,
        rPlinth: Math.max(rDome + 1.05 * S, rDome * 0.82 + tLen + 0.65 * S),
        tunnelW: 1.22 * S,
        tunnelH: 1.26 * S,
        tunnelLen: tLen,
        tunnelBaseZ: rDome * 0.72,
        tunnelTipZ: rDome * 0.72 + tLen,
        rVent: 0.24 * S,
        hasCampGear: hasCampGear ? 1 : 0
    });

    const matSnow = makeMat('mat_igloo_snow', 'primary_surface', { color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool' });
    const matIceBlock = makeMat('mat_igloo_ice_block', 'secondary_trim', { color: pal.ice, roughness: 0.44, metalness: 0.04, aoMode: 'cool' });
    const matIceSeam = makeMat('mat_igloo_seam', 'stone_mineral', { color: pal.seam, roughness: 0.78, metalness: 0.02, aoMode: 'cool' });
    const matRock = makeMat('mat_igloo_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02 });
    const matIceGlass = makeMat('mat_igloo_ice_glass', 'glass_clear', { color: '#B4ECFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.72, depthWrite: false });
    const matTimber = makeMat('mat_igloo_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matCloth = makeMat('mat_igloo_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_igloo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_igloo_iron', 'metal_hardware', { color: '#3E4650', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_igloo_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_igloo_snow) matByName.mat_igloo_snow.color.set(p.snow);
        if (matByName.mat_igloo_ice_block) matByName.mat_igloo_ice_block.color.set(p.ice);
        if (matByName.mat_igloo_seam) matByName.mat_igloo_seam.color.set(p.seam);
        if (matByName.mat_igloo_rock) matByName.mat_igloo_rock.color.set(p.rock);
        if (matByName.mat_igloo_timber) matByName.mat_igloo_timber.color.set(p.timber);
        if (matByName.mat_igloo_cloth) matByName.mat_igloo_cloth.color.set(p.cloth);
        if (matByName.mat_igloo_brass) matByName.mat_igloo_brass.color.set(p.brass);
        if (matByName.mat_igloo_hearth_glow) {
            matByName.mat_igloo_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_igloo_hearth_glow, g, 0.20);
            setNightEmissive(matByName.mat_igloo_hearth_glow, g, 1.55);
        }
    });

    const evalDomeRadius = (u) => {
        const clamped = Math.max(0, Math.min(1, u));
        return L.rDome * Math.pow(Math.max(0, 1 - Math.pow(clamped, 1.85)), 0.54);
    };

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH * 0.76],
        [0, L.plinthH * 0.76]
    ];
    const plinthBase = markNamedPart(makeMesh('igloo_permafrost_plinth', makeLatheProfile(plinthProfile, 24), matRock));
    animGroup.add(plinthBase);

    const snowCapProfile = [
        [0, L.plinthH * 0.72],
        [L.rPlinth * 0.93, L.plinthH * 0.72],
        [L.rPlinth * 0.96, L.plinthH * 0.88],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthSnow = markNamedPart(makeMesh('igloo_snow_cap', makeLatheProfile(snowCapProfile, 24), matSnow));
    animGroup.add(plinthSnow);

    const baseY = L.plinthH - 0.02 * S;
    const domeGroup = makeGroup('igloo_dome_group');
    animGroup.add(domeGroup);

    const domePairs = [[0, 0], [L.rDome * 0.96, 0]];
    for (let i = 1; i <= 14; i++) {
        const u = i / 15;
        domePairs.push([evalDomeRadius(u) * 0.96, u * L.domeH]);
    }
    domePairs.push([0, L.domeH * 0.99]);
    const innerDome = markNamedPart(makeMesh('igloo_dome_core', makeLatheProfile(domePairs, 24), matIceSeam));
    innerDome.position.set(0, baseY, 0);
    domeGroup.add(innerDome);

    const ringDefs = [
        { u: 0.13, count: 10, h: 0.44 * S, d: 0.24 * S, skipAzDeg: 28, phase: 0.0 },
        { u: 0.36, count: 9, h: 0.42 * S, d: 0.23 * S, skipAzDeg: 25, phase: 0.5 },
        { u: 0.59, count: 8, h: 0.40 * S, d: 0.22 * S, skipAzDeg: 0, phase: 0.25 },
        { u: 0.80, count: 6, h: 0.36 * S, d: 0.21 * S, skipAzDeg: 0, phase: 0.65 }
    ];

    let blockIdx = 0;
    for (let ri = 0; ri < ringDefs.length; ri++) {
        const rd = ringDefs[ri];
        const rCur = evalDomeRadius(rd.u);
        const yCur = baseY + rd.u * L.domeH;
        const du = 0.03;
        const dr = evalDomeRadius(Math.min(1, rd.u + du)) - evalDomeRadius(Math.max(0, rd.u - du));
        const dy = 2 * du * L.domeH;
        const tiltX = Math.atan2(dr, dy);
        const arcW = (2 * Math.PI * rCur / rd.count) * 0.90;
        const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(arcW, rd.h, rd.d, 0.045 * S, 2, 2.45));

        for (let bi = 0; bi < rd.count; bi++) {
            const az = ((bi + rd.phase) / rd.count) * Math.PI * 2;
            const normAz = Math.atan2(Math.sin(az), Math.cos(az));
            if (rd.skipAzDeg > 0 && Math.abs(normAz) < (rd.skipAzDeg * Math.PI) / 180) continue;

            blockIdx++;
            const useIce = (ri + bi) % 3 === 1;
            const blk = makeMesh(`igloo_block_${blockIdx}`, blockGeo, useIce ? matIceBlock : matSnow);
            const rPos = rCur - rd.d * 0.22;
            blk.position.set(Math.sin(az) * rPos, yCur, Math.cos(az) * rPos);
            blk.rotation.order = 'YXZ';
            blk.rotation.set(tiltX + (rand() - 0.5) * 0.04, az, (rand() - 0.5) * 0.035);
            domeGroup.add(blk);
        }
        blockGeo.dispose();
    }

    const crownR = evalDomeRadius(0.90) + 0.08 * S;
    const crownCapGeo = makeLatheProfile([
        [0, 0],
        [crownR, 0],
        [crownR * 0.96, 0.14 * S],
        [L.rVent + 0.14 * S, 0.24 * S],
        [0, 0.26 * S]
    ], 18);
    const crownCap = markNamedPart(makeMesh('igloo_crown_keystone', crownCapGeo, matSnow));
    crownCap.position.set(0, baseY + L.domeH * 0.89, 0);
    domeGroup.add(crownCap);

    const ventRingGeo = makeLatheProfile([
        [0, 0],
        [L.rVent + 0.12 * S, 0],
        [L.rVent + 0.10 * S, 0.14 * S],
        [L.rVent * 0.78, 0.16 * S],
        [0, 0.16 * S]
    ], 16);
    const ventRing = makeMesh('igloo_vent_collar', ventRingGeo, matIceBlock);
    ventRing.position.set(0, baseY + L.domeH + 0.06 * S, 0);
    domeGroup.add(ventRing);

    const flueX = 0.06 * S;
    const flueZ = -0.05 * S;
    const fluePipe = markNamedPart(makeMesh('igloo_stove_flue', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.46 * S], [0.13 * S, 0.48 * S], [0.13 * S, 0.54 * S], [0, 0.54 * S]
    ], 14), matIron));
    fluePipe.position.set(flueX, baseY + L.domeH + 0.12 * S, flueZ);
    domeGroup.add(fluePipe);

    const flueCap = makeMesh('igloo_flue_cap', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0.06 * S, 0.14 * S], [0, 0.15 * S]
    ], 14), matBrass);
    flueCap.position.set(flueX, baseY + L.domeH + 0.72 * S, flueZ);
    domeGroup.add(flueCap);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `flue_cap_strut_${sgn > 0 ? 'l' : 'r'}`,
            [flueX + sgn * 0.09 * S, baseY + L.domeH + 0.62 * S, flueZ],
            [flueX + sgn * 0.13 * S, baseY + L.domeH + 0.74 * S, flueZ],
            0.015 * S, matIron, { parent: domeGroup, embed: 0.015 * S }
        );
    }

    const tunnelArchPts = [];
    const tHalfW = L.tunnelW * 0.5;
    const archSpringY = L.tunnelH * 0.48;
    tunnelArchPts.push([-tHalfW, 0], [-tHalfW, archSpringY]);
    for (let k = 0; k <= 10; k++) {
        const ang = Math.PI - (k / 10) * Math.PI;
        tunnelArchPts.push([Math.cos(ang) * tHalfW, archSpringY + Math.sin(ang) * (L.tunnelH - archSpringY)]);
    }
    tunnelArchPts.push([tHalfW, archSpringY], [tHalfW, 0]);
    const tunnelBodyGeo = makeBeveledExtrude(tunnelArchPts, L.tunnelLen + 0.18 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.04 * S });
    const tunnelBody = markNamedPart(makeMesh('igloo_tunnel_body', tunnelBodyGeo, matIceSeam));
    tunnelBody.position.set(0, baseY, L.tunnelBaseZ + L.tunnelLen * 0.5 - 0.09 * S);
    animGroup.add(tunnelBody);

    const ribCount = 3;
    const ribArchPts = [];
    const rHalfW = tHalfW + 0.11 * S;
    ribArchPts.push([-rHalfW, 0], [-rHalfW, archSpringY]);
    for (let k = 0; k <= 10; k++) {
        const ang = Math.PI - (k / 10) * Math.PI;
        ribArchPts.push([Math.cos(ang) * rHalfW, archSpringY + Math.sin(ang) * (L.tunnelH - archSpringY + 0.10 * S)]);
    }
    ribArchPts.push([rHalfW, archSpringY], [rHalfW, 0]);
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribArchPts, 0.28 * S, 0.038 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (let i = 0; i < ribCount; i++) {
        const rz = L.tunnelBaseZ + 0.18 * S + (i / (ribCount - 1)) * (L.tunnelLen - 0.28 * S);
        const rib = makeMesh(`igloo_tunnel_rib_${i + 1}`, ribGeo, i === 1 ? matIceBlock : matSnow);
        rib.position.set(0, baseY, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const entryFrame = markNamedPart(makeMesh(
        'igloo_entry_vestibule',
        makeRecessedPanel(L.tunnelW * 0.78, L.tunnelH * 0.80, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    entryFrame.position.set(0, baseY + L.tunnelH * 0.40, L.tunnelTipZ + 0.02 * S);
    animGroup.add(entryFrame);

    const hearthGlowPane = makeMesh('igloo_hearth_interior_glow', makeRoundedBox(L.tunnelW * 0.56, L.tunnelH * 0.58, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    hearthGlowPane.position.set(0, baseY + L.tunnelH * 0.38, L.tunnelTipZ - 0.02 * S);
    animGroup.add(hearthGlowPane);

    const furCurtain = markNamedPart(makeMesh(
        'igloo_fur_curtain',
        makeSubdividedSheet(L.tunnelW * 0.38, L.tunnelH * 0.68, 0.045 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.05 * S, pleatAmp: 0.025 * S, pleatCount: 3, centered: false
        }),
        matCloth
    ));
    furCurtain.position.set(-L.tunnelW * 0.18, baseY + L.tunnelH * 0.72, L.tunnelTipZ + 0.08 * S);
    furCurtain.rotation.z = -0.14;
    animGroup.add(furCurtain);

    const entryStep = makeMesh('igloo_entry_step', makeRoundedBox(L.tunnelW * 0.92, 0.11 * S, 0.38 * S, 0.03 * S, 2, 2.4), matIceBlock);
    entryStep.position.set(0, L.plinthH + 0.04 * S, L.tunnelTipZ + 0.20 * S);
    animGroup.add(entryStep);

    const rShield = 0.20 * S;
    const shieldDisk = markNamedPart(makeMesh('igloo_crest_shield', makeLatheProfile([
        [0, 0], [rShield, 0], [rShield, 0.05 * S], [rShield * 0.90, 0.065 * S], [0, 0.065 * S]
    ], 18), matTimber));
    shieldDisk.rotation.x = Math.PI * 0.5;
    shieldDisk.position.set(0, baseY + L.tunnelH + 0.02 * S, L.tunnelTipZ + 0.04 * S);
    animGroup.add(shieldDisk);

    const motifMat = makeCanvasDecal('mat_igloo_arctic_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#EEF5FB', accentColor: '#66D9FF' });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NORTH', w * 0.5, h * 0.86, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('igloo_crest_decal', shieldDisk, motifMat, [rShield * 1.72, rShield * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.52 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.02 * S);
    const winGlowGeo = makeRoundedBox(0.36 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winGlassGeo = makeRoundedBox(0.40 * S, 0.38 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const winU = 0.44;
    const winR = evalDomeRadius(winU);
    const winY = baseY + winU * L.domeH;
    const winTilt = Math.atan2(evalDomeRadius(winU + 0.03) - evalDomeRadius(winU - 0.03), 0.06 * L.domeH);

    for (const [wi, azDeg] of [[1, 66], [2, -124]]) {
        const az = (azDeg * Math.PI) / 180;
        const wf = markNamedPart(makeMesh(`igloo_win_frame_${wi}`, winFrameGeo, matIceBlock));
        wf.position.set(Math.sin(az) * (winR + 0.01 * S), winY, Math.cos(az) * (winR + 0.01 * S));
        wf.rotation.order = 'YXZ';
        wf.rotation.set(winTilt, az, 0);

        const wg = makeMesh(`igloo_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(Math.sin(az) * (winR + 0.01 * S), winY, Math.cos(az) * (winR + 0.01 * S));
        wg.rotation.order = 'YXZ';
        wg.rotation.set(winTilt, az, 0);

        const wPane = makeMesh(`igloo_win_ice_${wi}`, winGlassGeo, matIceGlass, false);
        wPane.position.set(Math.sin(az) * (winR + 0.06 * S), winY, Math.cos(az) * (winR + 0.06 * S));
        wPane.rotation.order = 'YXZ';
        wPane.rotation.set(winTilt, az, 0);

        animGroup.add(wf, wg, wPane);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winGlassGeo.dispose();

    const driftDefs = [
        [1, L.rDome * 0.78, L.rDome * 0.62, 0.44 * S, 1.35, 0.62, 1.10],
        [2, -L.rDome * 0.86, L.rDome * 0.48, 0.40 * S, 1.20, 0.58, 1.25],
        [3, L.rDome * 0.55, -L.rDome * 0.88, 0.46 * S, 1.40, 0.65, 1.05],
        [4, -L.rDome * 0.62, -L.rDome * 0.82, 0.38 * S, 1.15, 0.60, 1.15]
    ];
    for (const [di, dx, dz, rad, sx, sy, sz] of driftDefs) {
        const dist = Math.hypot(dx, dz);
        const maxDist = L.rPlinth - rad * Math.max(sx, sz) * 0.65 - 0.08 * S;
        const kClamp = dist > maxDist ? maxDist / dist : 1;
        const drift = makeMesh(`igloo_snowdrift_${di}`, makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: di * 17 }), matSnow);
        drift.position.set(dx * kClamp, L.plinthH + rad * sy * 0.38, dz * kClamp);
        animGroup.add(drift);
    }

    const rearIceBaseX = -0.35 * S;
    const rearIceBaseZ = -(L.rDome + 0.38 * S);
    const rearIceClamp = Math.min(1, (L.rPlinth - 0.42 * S) / Math.hypot(rearIceBaseX, rearIceBaseZ));
    const rix = rearIceBaseX * rearIceClamp;
    const riz = rearIceBaseZ * rearIceClamp;
    for (const [ci, ox, oz, hC, rC, tiltZ] of [
        [1, 0, 0, 0.68 * S, 0.20 * S, 0.12],
        [2, 0.24 * S, 0.08 * S, 0.46 * S, 0.14 * S, -0.22],
        [3, -0.20 * S, 0.10 * S, 0.40 * S, 0.13 * S, 0.26]
    ]) {
        const spireGeo = makeFaceted(makeLatheProfile([
            [0, 0], [rC, 0], [rC * 0.86, hC * 0.55], [rC * 0.35, hC * 0.88], [0, hC]
        ], 6));
        const spire = makeMesh(`igloo_rear_ice_spire_${ci}`, spireGeo, matIceBlock);
        spire.position.set(rix + ox, baseY, riz + oz);
        spire.rotation.set(0.08, ci * 1.1, tiltZ);
        animGroup.add(spire);
    }

    if (hasCampGear) {
        const postRawX = L.tunnelW * 0.5 + 0.64 * S;
        const postRawZ = L.tunnelBaseZ + L.tunnelLen * 0.62;
        const postDist = Math.hypot(postRawX, postRawZ);
        const postMax = L.rPlinth - 0.36 * S;
        const pk = postDist > postMax ? postMax / postDist : 1;
        const lpX = postRawX * pk;
        const lpZ = postRawZ * pk;

        const postBase = makeMesh('lantern_post_plinth', makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.04 * S, 2, 2.4), matRock);
        postBase.position.set(lpX, L.plinthH + 0.06 * S, lpZ);
        animGroup.add(postBase);

        const lanternPost = markNamedPart(makeMesh('arctic_lantern_post', makeRoundedBox(0.14 * S, 1.62 * S, 0.14 * S, 0.03 * S, 2, 2.5), matTimber));
        lanternPost.position.set(lpX, L.plinthH + 0.82 * S, lpZ);
        animGroup.add(lanternPost);

        const armEndX = lpX - 0.42 * S;
        const armY = L.plinthH + 1.52 * S;
        makeStrutBetween('lantern_cross_arm', [lpX + 0.08 * S, armY, lpZ], [armEndX, armY, lpZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_arm_brace', [lpX, armY - 0.34 * S, lpZ], [lpX - 0.28 * S, armY, lpZ], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [armEndX + 0.06 * S, armY, lpZ], [armEndX + 0.06 * S, armY - 0.20 * S, lpZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanX = armEndX + 0.06 * S;
        const lanTopY = armY - 0.18 * S;
        const lanCap = makeMesh('lantern_brass_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.04 * S, 0.12 * S], [0, 0.13 * S]
        ], 12), matBrass);
        lanCap.position.set(lanX, lanTopY - 0.10 * S, lpZ);

        const lanGlow = markNamedPart(makeMesh('lantern_oil_core', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.11 * S, 0.12 * S], [0.09 * S, 0.24 * S], [0, 0.24 * S]
        ], 12), matGlow, false));
        lanGlow.position.set(lanX, lanTopY - 0.34 * S, lpZ);

        const lanBase = makeMesh('lantern_brass_base', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.05 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]
        ], 12), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.40 * S, lpZ);
        animGroup.add(lanCap, lanGlow, lanBase);

        const woodRawX = -(L.rDome * 0.74 + 0.34 * S);
        const woodRawZ = L.rDome * 0.52;
        const woodDist = Math.hypot(woodRawX, woodRawZ);
        const woodMax = L.rPlinth - 0.44 * S;
        const wk = woodDist > woodMax ? woodMax / woodDist : 1;
        const wx = woodRawX * wk;
        const wz = woodRawZ * wk;
        const rLog = 0.095 * S;
        const logGeo = makeLatheProfile([
            [0, -0.34 * S], [rLog, -0.34 * S], [rLog * 0.96, 0], [rLog, 0.34 * S], [0, 0.34 * S]
        ], 10);
        for (const [li, oy, oz, rotY] of [
            [1, rLog * 0.85, -rLog * 1.05, 0.18],
            [2, rLog * 0.85, rLog * 1.05, 0.12],
            [3, rLog * 2.45, 0, 0.15]
        ]) {
            const log = makeMesh(`camp_firewood_${li}`, logGeo, matTimber);
            log.position.set(wx, L.plinthH + oy, wz + oz);
            log.rotation.set(0, rotY, -Math.PI * 0.5);
            animGroup.add(log);
        }
        logGeo.dispose();

        const sledX = -(L.rDome * 0.92 + 0.14 * S);
        const sledZ = -0.18 * S;
        const sledClamp = Math.min(1, (L.rPlinth - 0.35 * S) / Math.hypot(sledX, sledZ));
        const sx = sledX * sledClamp;
        const sz = sledZ * sledClamp;
        const sledDeck = markNamedPart(makeMesh('leaning_wooden_sled', makeRoundedBox(0.10 * S, 1.08 * S, 0.52 * S, 0.025 * S, 2, 2.4), matTimber));
        sledDeck.position.set(sx, baseY + 0.52 * S, sz);
        sledDeck.rotation.set(0.06, 0.12, -0.26);
        animGroup.add(sledDeck);

        for (const [ri, dz] of [[1, -0.18 * S], [2, 0.18 * S]]) {
            const runner = makeMesh(`sled_runner_${ri}`, makeRoundedBox(0.045 * S, 1.12 * S, 0.055 * S, 0.012 * S, 1, 2.5), matIron);
            runner.position.set(sx - 0.07 * S, baseY + 0.51 * S, sz + dz);
            runner.rotation.set(0.06, 0.12, -0.26);
            animGroup.add(runner);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.tunnelTipZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, baseY + L.domeH + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [flueX, baseY + L.domeH + 0.88 * S, flueZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(domeGroup, { name: 'col_igloo_dome', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinthBase, { name: 'col_igloo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}