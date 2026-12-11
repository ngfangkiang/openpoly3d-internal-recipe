// Asset: red_carpet_runner | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Plush gala red carpet runner with gold border weave, brass threshold bars, stanchion posts, draped velvet ropes, corner uplights, and VIP stand.
// Archetype: ergonomic_furniture | Rig: static_diorama | Shading: hybrid

export const meta = {
    id: 'red_carpet_runner',
    name: 'Red Carpet Runner',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkway_runner', 'crowd_barrier', 'event_entrance'],
    sceneTags: ['red_carpet', 'runner', 'gala', 'vip', 'stanchion', 'velvet_rope', 'museum', 'premiere', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'emerald_gala', 'velvet_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        runnerLength: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 4.2, step: 0.4 },
        hasStanchions: { type: 'boolean', group: 'structure', default: true },
        hasVipUplights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Premiere Runner', values: { colorway: 'royal_crimson', accentColor: '', runnerLength: 3.0, hasStanchions: true, hasVipUplights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Carpet Mat', values: { colorway: 'royal_crimson', accentColor: '', runnerLength: 2.2, hasStanchions: false, hasVipUplights: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Gala', values: { colorway: 'emerald_gala', accentColor: '', runnerLength: 4.2, hasStanchions: true, hasVipUplights: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Premiere Glow', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', runnerLength: 3.4, hasStanchions: true, hasVipUplights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Velvet Noir Rope Line', values: { colorway: 'velvet_noir', accentColor: '#00E5FF', runnerLength: 3.0, hasStanchions: true, hasVipUplights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['velvet_stanchion_barrier', 'gala_spotlight_truss', 'museum_display_vitrine', 'awards_stage_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'emerald_gala', 'velvet_noir'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const runnerLength = clamp(options.runnerLength, 2.2, 4.2, 3.0);
    const hasStanchions = options.hasStanchions !== undefined ? Boolean(options.hasStanchions) : true;
    const hasVipUplights = options.hasVipUplights !== undefined ? Boolean(options.hasVipUplights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, runnerLength, hasStanchions, hasVipUplights, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            carpet: '#B52234', rope: '#9E1B2B', trim: '#D8A84E', piping: '#9B7128',
            brass: '#D4A24C', wood: '#5C3422', rubber: '#282C34', glow: '#FF9E2C'
        },
        emerald_gala: {
            carpet: '#1E6B4B', rope: '#17543B', trim: '#DFB45C', piping: '#9C7A32',
            brass: '#D8AE58', wood: '#4A3122', rubber: '#262B30', glow: '#FFE082'
        },
        velvet_noir: {
            carpet: '#2D2F3B', rope: '#8C2338', trim: '#C2CDD8', piping: '#7D8794',
            brass: '#BCC7D4', wood: '#2B2E36', rubber: '#1C1F26', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stanchionPairs = runnerLength >= 3.2 ? 3 : 2;
    const L = strictLayout({
        S,
        carpetW: 1.32 * S,
        carpetLen: runnerLength * S,
        underlayH: 0.008 * S,
        carpetH: 0.026 * S,
        carpetTopY: 0.032 * S,
        trimInset: 0.075 * S,
        trimW: 0.044 * S,
        trimH: 0.014 * S,
        pipingInset: 0.145 * S,
        pipingW: 0.018 * S,
        barDepth: 0.042 * S,
        barH: 0.038 * S,
        stanchionPairs,
        stanchionX: 0.84 * S,
        stanchionZMax: runnerLength * 0.36 * S,
        stanchionH: 0.92 * S,
        ropeAttachY: 0.78 * S,
        ropeSag: 0.22 * S,
        rStanchionBase: 0.135 * S,
        rStanchionPost: 0.024 * S,
        rRope: 0.024 * S,
        rUplight: 0.062 * S,
        uplightX: 0.82 * S,
        uplightZ: (runnerLength * 0.5 + 0.05) * S,
        signX: -1.16 * S,
        signZ: runnerLength * 0.36 * S,
        signH: 1.02 * S,
        rSignBase: 0.13 * S
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matRubber = makeMat('mat_runner_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matCarpet = makeMat('mat_runner_carpet', 'cloth_accent', {
        color: pal.carpet, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_runner_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_runner_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.28, microKind: 'cloth'
    });
    const matPiping = makeMat('mat_runner_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.50, metalness: 0.24
    });
    const matBrass = makeMat('mat_runner_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_runner_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_runner_glass', 'glass_clear', {
        color: '#CFE9F7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_runner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCarpetDecal = makeCanvasDecal('mat_carpet_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 194, 108, 0.72)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMed = Math.min(w, h) * 0.19;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = 'rgba(240, 206, 126, 0.82)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, rMed, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, rMed * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(244, 212, 134, 0.85)';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8;
            const rad = i % 2 === 0 ? rMed * 0.64 : rMed * 0.26;
            const px = Math.cos(ang) * rad;
            const py = Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        for (const sy of [0.16, 0.84]) {
            ctx.save();
            ctx.translate(cx, h * sy);
            ctx.strokeStyle = 'rgba(232, 194, 108, 0.68)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-w * 0.24, 0);
            ctx.lineTo(0, -18);
            ctx.lineTo(w * 0.24, 0);
            ctx.lineTo(0, 18);
            ctx.closePath();
            ctx.stroke();
            ctx.restore();
        }
    }, { width: 256, height: 512, roughness: 0.62, metalness: 0.20, alphaTest: 0.15 });

    const matVipPlaque = makeCanvasDecal('mat_vip_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E191B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB256';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.fillStyle = '#F2CA74';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('VIP GALA', w * 0.5, h * 0.36, w - 90);

        ctx.strokeStyle = '#DFB256';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.54);
        ctx.lineTo(w * 0.78, h * 0.54);
        ctx.stroke();

        ctx.fillStyle = '#F7E7C4';
        ctx.font = '600 28px Georgia, serif';
        ctx.fillText('PREMIERE ENTRY', w * 0.5, h * 0.70, w - 90);
    }, {
        width: 512, height: 320, roughness: 0.42, metalness: 0.18,
        transparent: false, nightEmissive: '#3A2A12', nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_runner_carpet) matByName.mat_runner_carpet.color.set(p.carpet);
        if (matByName.mat_runner_rope) matByName.mat_runner_rope.color.set(p.rope);
        if (matByName.mat_runner_trim) matByName.mat_runner_trim.color.set(p.trim);
        if (matByName.mat_runner_piping) matByName.mat_runner_piping.color.set(p.piping);
        if (matByName.mat_runner_brass) matByName.mat_runner_brass.color.set(p.brass);
        if (matByName.mat_runner_wood) matByName.mat_runner_wood.color.set(p.wood);
        if (matByName.mat_runner_rubber) matByName.mat_runner_rubber.color.set(p.rubber);
        if (matByName.mat_runner_glow) {
            matByName.mat_runner_glow.color.set(g);
            setDayEmissive(matByName.mat_runner_glow, g, 0.25);
            setNightEmissive(matByName.mat_runner_glow, g, 1.65);
        }
    });

    // 1. Primary Massing: Underlay + Plush Carpet Runner + Woven Gold Borders
    const underlay = markNamedPart(makeMesh(
        'carpet_underlay',
        makeRoundedBox(L.carpetW + 0.024 * S, L.underlayH, L.carpetLen + 0.024 * S, 0.004 * S, 1, 2.5),
        matRubber
    ));
    underlay.position.set(0, L.underlayH * 0.5, 0);
    animGroup.add(underlay);

    const carpetBody = markNamedPart(makeMesh(
        'carpet_body',
        makeRoundedBox(L.carpetW, L.carpetH, L.carpetLen, 0.010 * S, 2, smooth),
        matCarpet
    ));
    carpetBody.position.set(0, L.carpetTopY - L.carpetH * 0.5, 0);
    animGroup.add(carpetBody);

    const sideTrimLen = L.carpetLen - 0.16 * S;
    const endTrimW = L.carpetW - (L.trimInset + L.trimW * 0.5) * 2 - 0.004 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideTrim = makeMesh(
            `carpet_trim_${tag}`,
            makeRoundedBox(L.trimW, L.trimH, sideTrimLen, 0.004 * S, 1, 2.5),
            matTrim
        );
        sideTrim.position.set(sgn * (L.carpetW * 0.5 - L.trimInset), L.carpetTopY, 0);
        animGroup.add(sideTrim);

        const piping = makeMesh(
            `carpet_piping_${tag}`,
            makeRoundedBox(L.pipingW, 0.010 * S, sideTrimLen - 0.10 * S, 0.003 * S, 1, 2.5),
            matPiping
        );
        piping.position.set(sgn * (L.carpetW * 0.5 - L.pipingInset), L.carpetTopY, 0);
        animGroup.add(piping);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const endTrim = makeMesh(
            `carpet_trim_${tag}`,
            makeRoundedBox(endTrimW, L.trimH, L.trimW, 0.004 * S, 1, 2.5),
            matTrim
        );
        endTrim.position.set(0, L.carpetTopY, sgn * (L.carpetLen * 0.5 - 0.10 * S));
        animGroup.add(endTrim);
    }

    mountSurfaceDecal('carpet_motif_decal', carpetBody, matCarpetDecal, [L.carpetW * 0.56, L.carpetLen * 0.62], {
        face: '+y', surfaceOffset: 0.0045
    });

    // 2. Brass Threshold Gripper Bars, Corner Plates, Rivets & Gold Tassel Fringes
    const rivetGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.004 * S], [0.007 * S, 0.009 * S], [0, 0.010 * S]], 8);
    const fringeGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const barZ = sz * (L.carpetLen * 0.5 - 0.014 * S);
        const bar = markNamedPart(makeMesh(
            `carpet_threshold_${zTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.carpetW + 0.020 * S, L.barH, L.barDepth, 0.008 * S, 2, 2.4)),
            matBrass
        ));
        bar.position.set(0, L.barH * 0.5, barZ);
        animGroup.add(bar);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const corner = makeMesh(
                `carpet_corner_${zTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.barH + 0.007 * S, L.barDepth + 0.014 * S, 0.007 * S, 2, 2.4)),
                matBrass
            );
            corner.position.set(sx * (L.carpetW * 0.5 + 0.002 * S), (L.barH + 0.007 * S) * 0.5, barZ);
            animGroup.add(corner);
        }

        for (let ri = 0; ri < 3; ri++) {
            const rx = (ri - 1) * (L.carpetW * 0.34);
            const rivet = makeMesh(`carpet_rivet_${zTag}_${ri}`, rivetGeo, matPiping);
            rivet.position.set(rx, L.barH - 0.002 * S, barZ);
            animGroup.add(rivet);
        }

        for (let fi = 0; fi < 5; fi++) {
            const fx = (fi - 2) * (L.carpetW * 0.19);
            const fringe = makeMesh(`carpet_fringe_${zTag}_${fi}`, fringeGeo, matTrim);
            fringe.position.set(fx, 0.007 * S, sz * (L.carpetLen * 0.5 + 0.036 * S));
            animGroup.add(fringe);
        }
    }
    rivetGeo.dispose();
    fringeGeo.dispose();

    // 3. Secondary Structure: Brass Stanchion Posts & Draped Velvet Ropes
    const stanchionGroupL = makeGroup('stanchions_left_group');
    const stanchionGroupR = makeGroup('stanchions_right_group');
    if (hasStanchions) {
        animGroup.add(stanchionGroupL, stanchionGroupR);

        const padGeo = makeLatheProfile([
            [0, 0], [L.rStanchionBase + 0.006 * S, 0],
            [L.rStanchionBase + 0.006 * S, 0.010 * S],
            [L.rStanchionBase * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const baseGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rStanchionBase, 0.008 * S],
            [L.rStanchionBase, 0.022 * S],
            [L.rStanchionBase * 0.82, 0.044 * S],
            [L.rStanchionBase * 0.44, 0.068 * S],
            [0.036 * S, 0.088 * S], [0, 0.088 * S]
        ], 14);
        const postGeo = makeLatheProfile([
            [0, 0.072 * S], [0.030 * S, 0.072 * S],
            [0.025 * S, 0.12 * S], [L.rStanchionPost, 0.72 * S],
            [0.034 * S, 0.75 * S], [0.034 * S, 0.80 * S],
            [0.022 * S, 0.82 * S], [0.044 * S, 0.855 * S],
            [0.048 * S, 0.885 * S], [0.032 * S, 0.912 * S],
            [0, L.stanchionH]
        ], 14);
        const collarGeo = makeLatheProfile([
            [0, L.ropeAttachY - 0.014 * S], [0.046 * S, L.ropeAttachY - 0.012 * S],
            [0.046 * S, L.ropeAttachY + 0.012 * S], [0, L.ropeAttachY + 0.014 * S]
        ], 12);
        const claspGeo = makeLatheProfile([
            [0, -0.026 * S], [0.028 * S, -0.024 * S],
            [0.030 * S, 0.012 * S], [0.020 * S, 0.028 * S], [0, 0.032 * S]
        ], 10);

        const zCoords = [];
        for (let i = 0; i < L.stanchionPairs; i++) {
            const t = L.stanchionPairs === 1 ? 0.5 : i / (L.stanchionPairs - 1);
            zCoords.push(-L.stanchionZMax + t * (L.stanchionZMax * 2));
        }

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const sideGrp = sx > 0 ? stanchionGroupL : stanchionGroupR;
            const px = sx * L.stanchionX;

            for (let i = 0; i < zCoords.length; i++) {
                const pz = zCoords[i];
                const pad = makeMesh(`stanchion_pad_${sideTag}_${i}`, padGeo, matRubber);
                pad.position.set(px, 0, pz);
                const base = markNamedPart(makeMesh(`stanchion_base_${sideTag}_${i}`, baseGeo, matBrass));
                base.position.set(px, 0, pz);
                const post = markNamedPart(makeMesh(`stanchion_post_${sideTag}_${i}`, postGeo, matBrass));
                post.position.set(px, 0, pz);
                const collar = makeMesh(`stanchion_collar_${sideTag}_${i}`, collarGeo, matPiping);
                collar.position.set(px, 0, pz);
                sideGrp.add(pad, base, post, collar);
            }

            for (let i = 0; i < zCoords.length - 1; i++) {
                const z0 = zCoords[i] + 0.042 * S;
                const z1 = zCoords[i + 1] - 0.042 * S;
                const pts = [];
                const segs = 12;
                for (let k = 0; k <= segs; k++) {
                    const u = k / segs;
                    const z = z0 + (z1 - z0) * u;
                    const sag = Math.sin(u * Math.PI) * L.ropeSag;
                    pts.push([px, L.ropeAttachY - sag, z]);
                }
                const ropeGeo = makeTaperedTube(pts, L.rRope, 16, 8, { profile: 'round', capEnds: true });
                const rope = markNamedPart(makeMesh(`velvet_rope_${sideTag}_${i}`, ropeGeo, matRope));
                sideGrp.add(rope);

                const c0 = makeMesh(`rope_clasp_${sideTag}_${i}_a`, claspGeo, matBrass);
                c0.position.set(px, L.ropeAttachY, z0);
                c0.rotation.x = Math.PI * 0.5 + 0.35;
                const c1 = makeMesh(`rope_clasp_${sideTag}_${i}_b`, claspGeo, matBrass);
                c1.position.set(px, L.ropeAttachY, z1);
                c1.rotation.x = -Math.PI * 0.5 - 0.35;
                sideGrp.add(c0, c1);
            }
        }

        padGeo.dispose();
        baseGeo.dispose();
        postGeo.dispose();
        collarGeo.dispose();
        claspGeo.dispose();
    }

    // 4. Tertiary Accents: 4 Corner Gala Uplight Pods + VIP Welcome Plaque Stand
    const vipStandGroup = makeGroup('vip_stand_group');
    if (hasVipUplights) {
        const podBaseGeo = makeLatheProfile([
            [0, 0], [L.rUplight * 1.18, 0], [L.rUplight * 1.15, 0.018 * S],
            [L.rUplight * 0.88, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const podBodyGeo = makeLatheProfile([
            [0, 0], [L.rUplight * 0.84, 0], [L.rUplight * 0.94, 0.11 * S],
            [L.rUplight * 0.96, 0.13 * S], [L.rUplight * 0.78, 0.13 * S],
            [L.rUplight * 0.78, 0.095 * S], [0, 0.095 * S]
        ], 12);
        const lensGeo = makeLatheProfile([
            [0, 0.105 * S], [L.rUplight * 0.76, 0.105 * S],
            [L.rUplight * 0.76, 0.118 * S], [0, 0.122 * S]
        ], 12);
        const emitterGeo = makeLatheProfile([
            [0, 0.088 * S], [L.rUplight * 0.64, 0.088 * S],
            [L.rUplight * 0.64, 0.102 * S], [0, 0.104 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const ux = sx * L.uplightX;
                const uz = sz * L.uplightZ;

                const podBase = makeMesh(`uplight_base_${tag}`, podBaseGeo, matRubber);
                podBase.position.set(ux, 0, uz);
                animGroup.add(podBase);

                const podPivot = makeGroup(`uplight_head_${tag}`);
                podPivot.position.set(ux, 0.022 * S, uz);
                podPivot.rotation.set(-sz * 0.24, 0, sx * 0.24);
                const podBody = markNamedPart(makeMesh(`uplight_body_${tag}`, podBodyGeo, matBrass));
                const emitter = makeMesh(`uplight_emitter_${tag}`, emitterGeo, matGlow, false);
                const lens = makeMesh(`uplight_lens_${tag}`, lensGeo, matGlass, false);
                podPivot.add(podBody, emitter, lens);
                animGroup.add(podPivot);
            }
        }
        podBaseGeo.dispose();
        podBodyGeo.dispose();
        lensGeo.dispose();
        emitterGeo.dispose();

        // VIP Welcome Plaque Stand (Asymmetric Hero Accent at Front-Right Entry)
        vipStandGroup.position.set(L.signX, 0, L.signZ);
        vipStandGroup.rotation.y = 0.34;
        animGroup.add(vipStandGroup);

        const sPadGeo = makeLatheProfile([
            [0, 0], [L.rSignBase + 0.008 * S, 0],
            [L.rSignBase + 0.008 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const sBaseGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rSignBase, 0.008 * S], [L.rSignBase * 0.84, 0.042 * S],
            [0.034 * S, 0.075 * S], [0, 0.075 * S]
        ], 14);
        const sStemGeo = makeLatheProfile([
            [0, 0.062 * S], [0.026 * S, 0.062 * S], [0.022 * S, L.signH * 0.5],
            [0.030 * S, L.signH * 0.54], [0.022 * S, L.signH * 0.58],
            [0.020 * S, L.signH - 0.06 * S], [0.036 * S, L.signH - 0.04 * S],
            [0, L.signH - 0.04 * S]
        ], 12);

        vipStandGroup.add(
            makeMesh('vip_stand_pad', sPadGeo, matRubber),
            markNamedPart(makeMesh('vip_stand_base', sBaseGeo, matBrass)),
            markNamedPart(makeMesh('vip_stand_stem', sStemGeo, matBrass))
        );
        sPadGeo.dispose();
        sBaseGeo.dispose();
        sStemGeo.dispose();

        const signBoardHolder = makeGroup('vip_sign_board_holder');
        signBoardHolder.position.set(0, L.signH, 0.01 * S);
        signBoardHolder.rotation.x = -0.32;
        vipStandGroup.add(signBoardHolder);

        const boardW = 0.42 * S;
        const boardH = 0.28 * S;
        const boardD = 0.036 * S;
        const signFrame = markNamedPart(makeMesh(
            'vip_sign_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(boardW, boardH, boardD, 0.028 * S, 0.012 * S, 0.006 * S)),
            matWood
        ));
        signBoardHolder.add(signFrame);

        const signInsert = makeMesh(
            'vip_sign_insert',
            makeRoundedBox(boardW - 0.062 * S, boardH - 0.062 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        signInsert.position.set(0, 0, boardD * 0.5 - 0.008 * S);
        signBoardHolder.add(signInsert);

        mountSurfaceDecal('vip_sign_plaque_decal', signInsert, matVipPlaque, [boardW - 0.072 * S, boardH - 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        const signCrest = makeMesh(
            'vip_sign_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(boardW * 0.52, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.4)),
            matBrass
        );
        signCrest.position.set(0, boardH * 0.5 + 0.010 * S, 0);
        signBoardHolder.add(signCrest);

        const signBackPlate = makeMesh(
            'vip_sign_back_plate',
            makeRoundedBox(boardW * 0.44, boardH * 0.42, 0.014 * S, 0.005 * S, 1, 2.4),
            matBrass
        );
        signBackPlate.position.set(0, 0, -boardD * 0.5 - 0.004 * S);
        signBoardHolder.add(signBackPlate);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.carpetTopY, L.carpetLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('rear_entry', animGroup, [0, L.carpetTopY, -L.carpetLen * 0.5], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('runner_center', animGroup, [0, L.carpetTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(carpetBody, { name: 'col_carpet_runner', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasStanchions) {
        addAutoCollider(stanchionGroupL, { name: 'col_stanchions_l', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(stanchionGroupR, { name: 'col_stanchions_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    if (hasVipUplights) {
        addAutoCollider(vipStandGroup, { name: 'col_vip_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}