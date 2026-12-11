// Asset: wooden_prayer_beads | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted double-coiled wooden prayer beads with lotus guru bead, skinned silk tassel, optional lotus cushion tray & blessing tag.
export const meta = {
    id: 'wooden_prayer_beads',
    name: 'Wooden Prayer Beads',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_charm', 'meditation_relic'],
    sceneTags: ['prayer_beads', 'mala', 'wood', 'relic', 'charm', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'sandalwood', options: ['sandalwood', 'rosewood', 'ebony', 'bodhi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beadCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        hasCushionTray: { type: 'boolean', group: 'structure', default: true },
        hasCharmTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sandalwood Temple Mala',
            values: { woodFinish: 'sandalwood', accentColor: '', beadCount: 16, hasCushionTray: true, hasCharmTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Bodhi Strand',
            values: { woodFinish: 'bodhi', accentColor: '', beadCount: 12, hasCushionTray: false, hasCharmTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rosewood Shrine Set',
            values: { woodFinish: 'rosewood', accentColor: '', beadCount: 20, hasCushionTray: true, hasCharmTag: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Luminous Amber Vigil',
            values: { woodFinish: 'ebony', accentColor: '#FF9E2C', beadCount: 16, hasCushionTray: true, hasCharmTag: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ebony Scholar Beads',
            values: { woodFinish: 'ebony', accentColor: '#2F6FD6', beadCount: 14, hasCushionTray: false, hasCharmTag: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_incense_burner', 'silk_scroll_talisman', 'lacquered_tea_caddy', 'jade_lotus_amulet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['sandalwood', 'rosewood', 'ebony', 'bodhi'], 'sandalwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beadCount = clampInt(options.beadCount, 12, 20, 16);
    const hasCushionTray = options.hasCushionTray !== undefined ? Boolean(options.hasCushionTray) : true;
    const hasCharmTag = options.hasCharmTag !== undefined ? Boolean(options.hasCharmTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, beadCount, hasCushionTray, hasCharmTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        sandalwood: { wood: '#A46F3E', woodDark: '#734824', tray: '#4E2E1A', cushion: '#8C2D38', silk: '#C93B4B', guru: '#4FB878', brass: '#D4A24C' },
        rosewood: { wood: '#7C382B', woodDark: '#542119', tray: '#3B1914', cushion: '#2B4A6E', silk: '#D67B28', guru: '#E8A838', brass: '#E0B252' },
        ebony: { wood: '#3A3432', woodDark: '#262120', tray: '#2F2928', cushion: '#6D283A', silk: '#B83244', guru: '#38C8B8', brass: '#D6A854' },
        bodhi: { wood: '#C9A26B', woodDark: '#9A7544', tray: '#634326', cushion: '#3B6A4C', silk: '#B9472F', guru: '#E69A32', brass: '#CFA04E' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.sandalwood;
    const silkHex = resolveHex(accentColor, pal.silk);
    const guruHex = resolveHex(accentColor, pal.guru);

    const rBeadBase = (0.030 - (beadCount - 12) * 0.00075) * S;
    const footH = 0.018 * S;
    const trayH = 0.028 * S;
    const cushionH = 0.034 * S;
    const trayBaseY = footH - 0.004 * S;
    const cushionCenterY = trayBaseY + trayH * 0.82;
    const cushionTopY = cushionCenterY + cushionH * 0.50;
    const strandBaseY = hasCushionTray ? cushionTopY - 0.005 * S : 0;
    const rCoil = 0.138 * S;
    const lowerY = strandBaseY + rBeadBase * 0.90;
    const rGuru = rBeadBase * 1.45;
    const guruY = lowerY + 0.016 * S;
    const guruZ = rCoil + 0.006 * S;

    const L = strictLayout({
        S,
        beadCount,
        rBead: rBeadBase,
        rDivider: rBeadBase * 1.12,
        rCord: 0.0055 * S,
        rCoil,
        rUpperCoil: rCoil * 0.84,
        rTray: 0.212 * S,
        rCushion: 0.168 * S,
        footH,
        trayH,
        cushionH,
        trayBaseY,
        cushionCenterY,
        cushionTopY,
        strandBaseY,
        lowerY,
        rGuru,
        guruY,
        guruZ,
        tasselStartY: guruY - 0.004 * S,
        tasselStartZ: guruZ + rGuru * 1.18,
        tagW: 0.044 * S,
        tagH: 0.012 * S,
        tagD: 0.068 * S,
        pickupCenterY: lowerY + 0.032 * S
    });

    const matWood = makeMat('mat_beads_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.62, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_beads_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.58, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matTray = makeMat('mat_tray_lacquer', 'secondary_trim', {
        color: pal.tray, roughness: 0.44, metalness: 0.06, microKind: 'wood', aoMode: 'warm'
    });
    const matCushion = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSilk = makeMat('mat_silk_tassel', 'cloth_accent', {
        color: silkHex, roughness: 0.74, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGuruCore = makeMat('mat_guru_bead_core', 'emissive_core', {
        color: guruHex, roughness: 0.14, metalness: 0.08,
        emissive: guruHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: guruHex, dayEmissiveIntensity: 0.18,
        nightEmissive: guruHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matCushionDecal = makeCanvasDecal('mat_cushion_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C36A';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.16);
            ctx.quadraticCurveTo(r * 0.22, -r * 0.48, 0, -r * 0.76);
            ctx.quadraticCurveTo(-r * 0.22, -r * 0.48, 0, -r * 0.16);
            ctx.fillStyle = 'rgba(232, 195, 106, 0.28)';
            ctx.fill();
            ctx.strokeStyle = '#F2D480';
            ctx.lineWidth = w * 0.010;
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = '#F2D480';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.42 });

    const matCharmDecal = makeCanvasDecal('mat_charm_tag_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.10;
        ctx.strokeStyle = '#E6BD62';
        ctx.lineWidth = w * 0.032;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.lineWidth = w * 0.016;
        ctx.strokeRect(pad * 1.6, pad * 1.6, w - pad * 3.2, h - pad * 3.2);
        const cx = w * 0.5, cy = h * 0.5;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, -h * 0.15, w * 0.08, h * 0.12, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(238, 202, 112, 0.85)';
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 384, transparent: true, roughness: 0.38, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.sandalwood;
        const sHex = rHex(applied.accentColor, p.silk);
        const gHex = rHex(applied.accentColor, p.guru);
        if (matByName.mat_beads_wood) matByName.mat_beads_wood.color.set(p.wood);
        if (matByName.mat_beads_wood_dark) matByName.mat_beads_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tray_lacquer) matByName.mat_tray_lacquer.color.set(p.tray);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.cushion);
        if (matByName.mat_silk_tassel) matByName.mat_silk_tassel.color.set(sHex);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_guru_bead_core) {
            matByName.mat_guru_bead_core.color.set(gHex);
            setDayEmissive(matByName.mat_guru_bead_core, gHex, 0.18);
            setNightEmissive(matByName.mat_guru_bead_core, gHex, 1.25);
        }
    });

    if (hasCushionTray) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            octPts.push([Math.cos(a) * L.rTray, Math.sin(a) * L.rTray]);
        }
        const trayBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.trayH, 0.006 * S, {
            axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
        }));
        const trayMesh = markNamedPart(makeMesh('lotus_display_tray', trayBaseGeo, matTray));
        trayMesh.position.set(0, L.trayBaseY + L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayBaseGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCushion * 0.94, 0], [L.rCushion * 1.06, 0.006 * S],
            [L.rCushion * 1.08, 0.015 * S], [L.rCushion * 0.98, 0.018 * S],
            [L.rCushion * 0.90, 0.010 * S], [0, 0.008 * S]
        ], 24));
        const rimMesh = makeMesh('tray_brass_inlay_rim', rimGeo, matBrass);
        rimMesh.position.set(0, L.trayBaseY + L.trayH - 0.003 * S, 0);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.022 * S, 0.007 * S], [0.015 * S, 0.013 * S],
            [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
        ], 10));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`tray_brass_foot_${i + 1}`, footGeo, matBrass);
            foot.position.set(Math.cos(a) * L.rTray * 0.72, 0, Math.sin(a) * L.rTray * 0.72);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, -L.cushionH * 0.48], [L.rCushion * 0.86, -L.cushionH * 0.45],
            [L.rCushion * 0.99, -L.cushionH * 0.05], [L.rCushion * 0.94, L.cushionH * 0.34],
            [L.rCushion * 0.72, L.cushionH * 0.50], [0, L.cushionH * 0.52]
        ], 24);
        const cushionMesh = markNamedPart(makeMesh('brocade_velvet_cushion', cushionGeo, matCushion));
        cushionMesh.position.set(0, L.cushionCenterY, 0);
        animGroup.add(cushionMesh);
        cushionGeo.dispose();

        const medDia = L.rCushion * 0.92;
        mountSurfaceDecal('cushion_lotus_medallion', cushionMesh, matCushionDecal, [medDia, medDia], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const beadGeo = makeLatheProfile([
        [0, -L.rBead * 0.84], [L.rBead * 0.36, -L.rBead * 0.84],
        [L.rBead * 0.82, -L.rBead * 0.56], [L.rBead * 1.00, -L.rBead * 0.14],
        [L.rBead * 0.95, 0], [L.rBead * 1.00, L.rBead * 0.14],
        [L.rBead * 0.82, L.rBead * 0.56], [L.rBead * 0.36, L.rBead * 0.84],
        [0, L.rBead * 0.84]
    ], 12);

    const dividerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rDivider * 0.68], [L.rDivider * 0.48, -L.rDivider * 0.68],
        [L.rDivider * 0.86, -L.rDivider * 0.38], [L.rDivider * 1.06, -L.rDivider * 0.16],
        [L.rDivider * 0.92, 0], [L.rDivider * 1.06, L.rDivider * 0.16],
        [L.rDivider * 0.86, L.rDivider * 0.38], [L.rDivider * 0.48, L.rDivider * 0.68],
        [0, L.rDivider * 0.68]
    ], 12));

    const lowerCordPts = [];
    const cordSegs = 32;
    for (let i = 0; i < cordSegs; i++) {
        const a = (i / cordSegs) * Math.PI * 2;
        const lift = Math.max(0, Math.sin(a)) * 0.008 * S;
        lowerCordPts.push([Math.cos(a) * L.rCoil, L.lowerY + lift, Math.sin(a) * L.rCoil]);
    }
    const lowerCordGeo = makeTaperedTube(lowerCordPts, L.rCord, 32, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh('lower_strand_cord', lowerCordGeo, matSilk)));
    lowerCordGeo.dispose();

    const angStart = Math.PI * 0.5 + 0.36;
    const angSpan = Math.PI * 2 - 0.72;
    const dividerIndices = new Set([Math.floor(beadCount * 0.25), Math.floor(beadCount * 0.5), Math.floor(beadCount * 0.75)]);

    for (let i = 0; i < beadCount; i++) {
        const t = beadCount > 1 ? i / (beadCount - 1) : 0.5;
        const ang = angStart + t * angSpan;
        const bx = Math.cos(ang) * L.rCoil;
        const bz = Math.sin(ang) * L.rCoil;
        const by = L.lowerY + Math.max(0, Math.sin(ang)) * 0.008 * S;
        const isDiv = dividerIndices.has(i);
        const useMat = isDiv ? matBrass : (i % 3 === 0 ? matWoodDark : matWood);
        const mesh = makeMesh(isDiv ? `divider_bead_${i + 1}` : `lower_wood_bead_${i + 1}`, isDiv ? dividerGeo : beadGeo, useMat);
        mesh.position.set(bx, by, bz);
        mesh.rotation.set(
            (rand() - 0.5) * 0.08,
            -ang,
            Math.PI * 0.5 + (rand() - 0.5) * 0.08
        );
        animGroup.add(mesh);
    }

    const upperCount = Math.max(6, Math.round(beadCount * 0.55));
    const upAngStart = Math.PI * 0.94;
    const upAngEnd = Math.PI * 2.06;
    const upperCordPts = [];
    for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const a = upAngStart + u * (upAngEnd - upAngStart);
        const arch = Math.sin(u * Math.PI);
        const r = L.rCoil - (L.rCoil - L.rUpperCoil) * arch;
        const y = L.lowerY + L.rBead * (0.12 + 1.38 * arch);
        upperCordPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
    const upperCordGeo = makeTaperedTube(upperCordPts, L.rCord, 20, 6);
    animGroup.add(markNamedPart(makeMesh('upper_coil_cord', upperCordGeo, matSilk)));
    upperCordGeo.dispose();

    for (let i = 0; i < upperCount; i++) {
        const u = (i + 0.5) / upperCount;
        const a = upAngStart + u * (upAngEnd - upAngStart);
        const arch = Math.sin(u * Math.PI);
        const r = L.rCoil - (L.rCoil - L.rUpperCoil) * arch;
        const y = L.lowerY + L.rBead * (0.18 + 1.38 * arch);
        const isCenterAccent = i === Math.floor(upperCount * 0.5);
        const useMat = isCenterAccent ? matBrass : (i % 2 === 0 ? matWood : matWoodDark);
        const mesh = makeMesh(isCenterAccent ? 'upper_crown_divider' : `upper_wood_bead_${i + 1}`, isCenterAccent ? dividerGeo : beadGeo, useMat);
        mesh.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        mesh.rotation.set(
            (rand() - 0.5) * 0.08,
            -a,
            Math.PI * 0.5 + (rand() - 0.5) * 0.08
        );
        animGroup.add(mesh);
    }

    beadGeo.dispose();
    dividerGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.guruY, L.guruZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const guruOffset = makeOffsetGroup(corePivot, 'guru_tilt_offset', { rot: [0.42, 0, 0] });

    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rGuru * 0.96], [L.rGuru * 0.52, -L.rGuru * 0.96],
        [L.rGuru * 0.92, -L.rGuru * 0.62], [L.rGuru * 1.04, -L.rGuru * 0.36],
        [L.rGuru * 0.80, -L.rGuru * 0.36], [0, -L.rGuru * 0.50]
    ], 12));
    guruOffset.add(markNamedPart(makeMesh('guru_lotus_calyx', calyxGeo, matBrass)));
    calyxGeo.dispose();

    const guruGeo = makeLatheProfile([
        [0, -L.rGuru * 0.74], [L.rGuru * 0.66, -L.rGuru * 0.64],
        [L.rGuru * 1.02, -L.rGuru * 0.14], [L.rGuru * 1.02, L.rGuru * 0.16],
        [L.rGuru * 0.72, L.rGuru * 0.66], [0, L.rGuru * 0.78]
    ], 16);
    guruOffset.add(markNamedPart(makeMesh('guru_jade_bead', guruGeo, matGuruCore)));
    guruGeo.dispose();

    const stupaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rGuru * 0.62], [L.rGuru * 0.68, L.rGuru * 0.62],
        [L.rGuru * 0.58, L.rGuru * 0.88], [L.rGuru * 0.34, L.rGuru * 1.04],
        [L.rGuru * 0.44, L.rGuru * 1.24], [L.rGuru * 0.22, L.rGuru * 1.44],
        [0, L.rGuru * 1.50]
    ], 12));
    guruOffset.add(markNamedPart(makeMesh('guru_stupa_finial', stupaGeo, matBrass)));
    stupaGeo.dispose();

    const jumpRingPts = [];
    const rJump = 0.015 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        jumpRingPts.push([Math.cos(a) * rJump, L.rGuru * 1.46 + Math.sin(a) * rJump, 0]);
    }
    const jumpRingGeo = makeTaperedTube(jumpRingPts, 0.0036 * S, 12, 6, { closed: true });
    guruOffset.add(makeMesh('guru_brass_ring', jumpRingGeo, matBrass));
    jumpRingGeo.dispose();

    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [0, L.tasselStartY, L.tasselStartZ], {
        role: 'tassel_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-35, 35], z: [-25, 25] }
    });

    const knotGeo = makeLatheProfile([
        [0, -0.012 * S], [0.013 * S, -0.010 * S], [0.016 * S, 0],
        [0.013 * S, 0.010 * S], [0, 0.012 * S]
    ], 10);
    const knotMesh = makeMesh('tassel_silk_knot', knotGeo, matSilk);
    knotMesh.rotation.x = Math.PI * 0.5;
    tasselPivot.add(knotMesh);
    knotGeo.dispose();

    const bellCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.015 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const bellCap = makeMesh('tassel_brass_cap', bellCapGeo, matBrass);
    bellCap.position.set(0, -0.004 * S, 0.010 * S);
    bellCap.rotation.x = Math.PI * 0.58;
    tasselPivot.add(bellCap);
    bellCapGeo.dispose();

    const yRestLocal = Math.min(-0.016 * S, (hasCushionTray ? 0.018 * S : 0.016 * S) - L.tasselStartY);
    const tasselPts = [
        [0, -0.004 * S, 0.014 * S],
        [0, yRestLocal * 0.42, 0.046 * S],
        [0.004 * S, yRestLocal * 0.86, 0.082 * S],
        [0.008 * S, yRestLocal, 0.124 * S],
        [0.012 * S, yRestLocal + 0.002 * S, 0.162 * S]
    ];
    const tasselRadii = [0.011 * S, 0.016 * S, 0.021 * S, 0.023 * S, 0.018 * S];
    makeSkinnedTube('prayer_beads_tassel', tasselPts, tasselRadii, matSilk, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
        tubularSeg: 14, radialSeg: 8, pinRoot: true
    });

    const dropBeadGeo = makeLatheProfile([
        [0, -0.010 * S], [0.009 * S, -0.004 * S], [0.009 * S, 0.004 * S], [0, 0.010 * S]
    ], 8);
    for (const [idx, sgn] of [[-1, -1], [1, 1]].entries()) {
        const sideCordPts = [
            [0, -0.002 * S, 0.004 * S],
            [sgn[0] * 0.024 * S, yRestLocal * 0.55, 0.032 * S],
            [sgn[0] * 0.038 * S, yRestLocal + 0.004 * S, 0.068 * S]
        ];
        const sideCordGeo = makeTaperedTube(sideCordPts, 0.0032 * S, 8, 5);
        tasselPivot.add(makeMesh(`tassel_side_cord_${idx + 1}`, sideCordGeo, matSilk));
        sideCordGeo.dispose();

        const drop = makeMesh(`tassel_drop_bead_${idx + 1}`, dropBeadGeo, matBrass);
        drop.position.set(sgn[0] * 0.038 * S, yRestLocal + 0.004 * S, 0.068 * S);
        tasselPivot.add(drop);
    }
    dropBeadGeo.dispose();

    if (hasCharmTag) {
        const tagY = hasCushionTray ? 0.010 * S : 0.008 * S;
        const tagX = -0.094 * S;
        const tagZ = L.guruZ + 0.072 * S;
        const tagCordPts = [
            [-0.006 * S, L.guruY, L.guruZ + L.rGuru * 0.95],
            [-0.048 * S, (L.guruY + tagY) * 0.52, L.guruZ + 0.046 * S],
            [tagX + 0.008 * S, tagY + L.tagH * 0.45, tagZ - L.tagD * 0.42]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0034 * S, 10, 6);
        animGroup.add(makeMesh('charm_tag_cord', tagCordGeo, matSilk));
        tagCordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('wooden_blessing_tag', tagGeo, matWoodDark));
        tagMesh.position.set(tagX, tagY + L.tagH * 0.5, tagZ);
        tagMesh.rotation.set(0, 0.34, 0);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [0.008 * S, -0.006 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]
        ], 8));
        const eyelet = makeMesh('charm_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(tagX + Math.sin(0.34) * (-L.tagD * 0.38), tagY + L.tagH * 0.55, tagZ + Math.cos(0.34) * (-L.tagD * 0.38));
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        mountSurfaceDecal('charm_tag_motif', tagMesh, matCharmDecal, [L.tagW * 0.78, L.tagD * 0.78], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_prayer_beads_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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