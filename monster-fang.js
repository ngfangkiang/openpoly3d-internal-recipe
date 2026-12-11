// Asset: monster_fang | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'monster_fang',
    name: 'Monster Fang',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_reagent', 'monster_trophy'],
    sceneTags: ['fang', 'monster', 'trophy', 'loot', 'pickup', 'crafting', 'orc_monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fangCurve: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.1 },
        hasRuneBinding: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpha Hunter Fang', values: { rarity: 'epic', accentColor: '', fangCurve: 0.55, hasRuneBinding: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Beast Tooth', values: { rarity: 'rare', accentColor: '', fangCurve: 0.30, hasRuneBinding: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Elder Wyrm Fang', values: { rarity: 'legendary', accentColor: '', fangCurve: 0.80, hasRuneBinding: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Cursed Venom Fang', values: { rarity: 'epic', accentColor: '#FF3B6B', fangCurve: 0.60, hasRuneBinding: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Frost Dire Fang', values: { rarity: 'legendary', accentColor: '#00E5FF', fangCurve: 0.45, hasRuneBinding: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monster_claw_trophy', 'beast_hide_bundle', 'alchemy_venom_vial', 'hunter_trophy_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fangCurve = clamp(options.fangCurve, 0.25, 0.85, 0.55);
    const hasRuneBinding = options.hasRuneBinding !== undefined ? Boolean(options.hasRuneBinding) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fangCurve, hasRuneBinding, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        rare: { ivory: '#EFE6D2', root: '#8C7A64', plinth: '#424852', leather: '#5A3A22', metal: '#8E99A8', glow: '#39D353' },
        epic: { ivory: '#F5E9CE', root: '#7D6652', plinth: '#3A3E48', leather: '#52321E', metal: '#D4A24C', glow: '#FF9E2C' },
        legendary: { ivory: '#FFF3DA', root: '#6A4E42', plinth: '#32353E', leather: '#47241C', metal: '#E6B84C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fangCurve,
        rPlinth: 0.135 * S,
        plinthH: 0.036 * S,
        rRoot: 0.078 * S,
        rootTopY: 0.105 * S,
        rFangBase: 0.066 * S,
        fangH: 0.435 * S,
        rSpur: 0.022 * S,
        rGem: 0.024 * S
    });

    const matIvory = makeMat('mat_fang_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matRoot = makeMat('mat_fang_root', 'stone_mineral', {
        color: pal.root, roughness: 0.84, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_fang_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.78, metalness: 0.05,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_fang_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_fang_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVenom = makeMat('mat_fang_venom', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCore = makeMat('mat_fang_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_fang_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = Math.max(5, w * 0.055);
        ctx.lineCap = 'round';
        for (const ox of [-0.18, 0, 0.18]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + ox - 0.05), h * 0.22);
            ctx.quadraticCurveTo(w * (0.5 + ox + 0.04), h * 0.44, w * (0.5 + ox - 0.02), h * 0.64);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF3DA';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HUNTER', w * 0.5, h * 0.81, w * 0.68);
    }, {
        width: 256, height: 256, roughness: 0.62, metalness: 0.08,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fang_ivory) matByName.mat_fang_ivory.color.set(p.ivory);
        if (matByName.mat_fang_root) matByName.mat_fang_root.color.set(p.root);
        if (matByName.mat_fang_plinth) matByName.mat_fang_plinth.color.set(p.plinth);
        if (matByName.mat_fang_leather) matByName.mat_fang_leather.color.set(p.leather);
        if (matByName.mat_fang_metal) matByName.mat_fang_metal.color.set(p.metal);
        if (matByName.mat_fang_venom) {
            matByName.mat_fang_venom.color.set(g);
            setDayEmissive(matByName.mat_fang_venom, g, 0.30);
            setNightEmissive(matByName.mat_fang_venom, g, 1.35);
        }
        if (matByName.mat_fang_core) {
            matByName.mat_fang_core.color.set(g);
            setDayEmissive(matByName.mat_fang_core, g, 0.40);
            setNightEmissive(matByName.mat_fang_core, g, 1.50);
        }
        if (matByName.mat_fang_tag_decal) {
            setDayEmissive(matByName.mat_fang_tag_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_fang_tag_decal, g, 0.55);
        }
    });

    const evalFangPos = (u) => {
        const y0 = L.rootTopY - 0.032 * S;
        const y = y0 + u * (L.fangH - y0) + Math.sin(u * Math.PI) * 0.022 * S;
        const z = -0.034 * S - Math.sin(u * Math.PI * 0.85) * 0.042 * S * L.fangCurve + Math.pow(u, 1.85) * (0.145 * S * L.fangCurve + 0.045 * S);
        const x = Math.sin(u * Math.PI) * 0.012 * S;
        return [x, y, z];
    };

    const evalFangRadius = (u) => L.rFangBase * Math.pow(Math.max(0, 1 - u), 0.72) + 0.0025 * S;

    const evalFangFrame = (u) => {
        const eps = 0.008;
        const p0 = evalFangPos(Math.max(0, u - eps));
        const p1 = evalFangPos(Math.min(1, u + eps));
        const pos = evalFangPos(u);
        const tVec = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        const right = new THREE.Vector3(1, 0, 0);
        const fwd = new THREE.Vector3().crossVectors(right, tVec).normalize();
        const side = new THREE.Vector3().crossVectors(tVec, fwd).normalize();
        return { pos, tVec, fwd, side, r: evalFangRadius(u) };
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.02, L.plinthH * 0.35],
        [L.rPlinth * 0.94, L.plinthH * 0.82], [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fang_trophy_plinth', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.96, L.plinthH * 0.25], [L.rPlinth * 1.05, L.plinthH * 0.32],
        [L.rPlinth * 1.05, L.plinthH * 0.56], [L.rPlinth * 0.95, L.plinthH * 0.64]
    ], 16));
    animGroup.add(makeMesh('fang_plinth_rim', plinthRimGeo, matMetal));
    plinthRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`fang_plinth_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rPlinth * 0.90, L.plinthH + 0.002 * S, Math.sin(ang) * L.rPlinth * 0.90);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rootGeo = makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rRoot * 1.18, L.plinthH - 0.008 * S],
        [L.rRoot * 1.12, L.plinthH + 0.024 * S], [L.rRoot * 0.96, L.rootTopY * 0.82],
        [L.rFangBase * 0.94, L.rootTopY + 0.012 * S], [0, L.rootTopY + 0.012 * S]
    ], 14);
    const rootMesh = markNamedPart(makeMesh('fang_root_socket', rootGeo, matRoot));
    rootMesh.position.set(0, 0, -0.026 * S);
    animGroup.add(rootMesh);
    rootGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const lobePts = [
            [c * L.rRoot * 0.92, L.plinthH + 0.004 * S, -0.026 * S + s * L.rRoot * 0.92],
            [c * L.rRoot * 0.88, L.plinthH + 0.036 * S, -0.028 * S + s * L.rRoot * 0.88],
            [c * L.rFangBase * 0.72, L.rootTopY + 0.010 * S, -0.030 * S + s * L.rFangBase * 0.72]
        ];
        const lobeGeo = makeTaperedTube(lobePts, [0.022 * S, 0.018 * S, 0.010 * S], 6, 8);
        animGroup.add(makeMesh(`fang_root_lobe_${i + 1}`, lobeGeo, matRoot));
        lobeGeo.dispose();
    }

    const fangPts = [];
    const fangRadii = [];
    const segCount = 18;
    for (let i = 0; i <= segCount; i++) {
        const u = i / segCount;
        fangPts.push(evalFangPos(u));
        fangRadii.push(evalFangRadius(u));
    }
    const fangGeo = makeTaperedTube(fangPts, fangRadii, 22, 14, {
        profile: 'round', aspect: 1.24, ridge: 0.14, edgePinch: 0.16, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('fang_main_body', fangGeo, matIvory)));
    fangGeo.dispose();

    const spurPts = [
        [0.038 * S, L.rootTopY - 0.016 * S, -0.012 * S],
        [0.068 * S, L.rootTopY + 0.042 * S, 0.008 * S],
        [0.088 * S, L.rootTopY + 0.105 * S, 0.036 * S]
    ];
    const spurGeo = makeTaperedTube(spurPts, [L.rSpur, L.rSpur * 0.62, 0.002 * S], 10, 8, {
        profile: 'round', aspect: 1.15, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('fang_side_spur', spurGeo, matIvory)));
    spurGeo.dispose();

    for (const [idx, u] of [[1, 0.44], [2, 0.58], [3, 0.72]]) {
        const f = evalFangFrame(u);
        const barbPts = [
            [f.pos[0] + f.fwd.x * f.r * 0.55, f.pos[1] + f.fwd.y * f.r * 0.55, f.pos[2] + f.fwd.z * f.r * 0.55],
            [f.pos[0] + f.fwd.x * (f.r * 1.38 + 0.012 * S), f.pos[1] + f.fwd.y * (f.r * 1.38 + 0.012 * S) - 0.010 * S, f.pos[2] + f.fwd.z * (f.r * 1.38 + 0.012 * S)]
        ];
        const barbGeo = makeTaperedTube(barbPts, [f.r * 0.28, 0.002 * S], 5, 6);
        animGroup.add(makeMesh(`fang_inner_serration_${idx}`, barbGeo, matIvory));
        barbGeo.dispose();
    }

    const rearSpinePts = [];
    const rearSpineRadii = [];
    for (let i = 0; i <= 10; i++) {
        const u = 0.08 + (i / 10) * 0.76;
        const f = evalFangFrame(u);
        const rBack = f.r * 1.14;
        rearSpinePts.push([
            f.pos[0] - f.fwd.x * rBack,
            f.pos[1] - f.fwd.y * rBack,
            f.pos[2] - f.fwd.z * rBack
        ]);
        rearSpineRadii.push(Math.max(0.003 * S, f.r * 0.22));
    }
    const rearSpineGeo = makeTaperedTube(rearSpinePts, rearSpineRadii, 12, 6);
    animGroup.add(makeMesh('fang_rear_ridge', rearSpineGeo, matRoot));
    rearSpineGeo.dispose();

    for (const [idx, uRing] of [[1, 0.07], [2, 0.14], [3, 0.21]]) {
        const f = evalFangFrame(uRing);
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const cx = Math.cos(a) * f.r * 1.03;
            const cz = Math.sin(a) * f.r * 1.24;
            ringPts.push([
                f.pos[0] + f.side.x * cx + f.fwd.x * cz,
                f.pos[1] + f.side.y * cx + f.fwd.y * cz,
                f.pos[2] + f.side.z * cx + f.fwd.z * cz
            ]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, 14, 6, { closed: true });
        animGroup.add(makeMesh(`fang_growth_ring_${idx}`, ringGeo, matRoot));
        ringGeo.dispose();
    }

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const veinPts = [];
        const veinRadii = [];
        for (let i = 0; i <= 10; i++) {
            const u = 0.26 + (i / 10) * 0.56;
            const f = evalFangFrame(u);
            const rOff = f.r * 0.96;
            veinPts.push([
                f.pos[0] + f.side.x * sgn * rOff + f.fwd.x * (f.r * 0.18),
                f.pos[1] + f.side.y * sgn * rOff + f.fwd.y * (f.r * 0.18),
                f.pos[2] + f.side.z * sgn * rOff + f.fwd.z * (f.r * 0.18)
            ]);
            veinRadii.push(Math.max(0.0025 * S, f.r * 0.14 * Math.sin((i / 10) * Math.PI * 0.85 + 0.15)));
        }
        const veinGeo = makeTaperedTube(veinPts, veinRadii, 12, 6);
        animGroup.add(makeMesh(`fang_venom_vein_${sideTag}`, veinGeo, matVenom, false));
        veinGeo.dispose();
    }

    if (hasRuneBinding) {
        const collarFrame = evalFangFrame(0.16);
        const collarPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            const cx = Math.cos(a) * (collarFrame.r * 1.12 + 0.004 * S);
            const cz = Math.sin(a) * (collarFrame.r * 1.34 + 0.004 * S);
            collarPts.push([
                collarFrame.pos[0] + collarFrame.side.x * cx + collarFrame.fwd.x * cz,
                collarFrame.pos[1] + collarFrame.side.y * cx + collarFrame.fwd.y * cz,
                collarFrame.pos[2] + collarFrame.side.z * cx + collarFrame.fwd.z * cz
            ]);
        }
        const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' }));
        animGroup.add(markNamedPart(makeMesh('fang_bronze_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        for (const [idx, uWrap, tilt] of [[1, 0.24, 0.010 * S], [2, 0.30, -0.010 * S], [3, 0.36, 0.008 * S]]) {
            const wf = evalFangFrame(uWrap);
            const wrapPts = [];
            for (let k = 0; k < 14; k++) {
                const a = (k / 14) * Math.PI * 2;
                const cx = Math.cos(a) * (wf.r * 1.07 + 0.003 * S);
                const cz = Math.sin(a) * (wf.r * 1.29 + 0.003 * S);
                const dy = Math.sin(a) * tilt;
                wrapPts.push([
                    wf.pos[0] + wf.side.x * cx + wf.fwd.x * cz + wf.tVec.x * dy,
                    wf.pos[1] + wf.side.y * cx + wf.fwd.y * cz + wf.tVec.y * dy,
                    wf.pos[2] + wf.side.z * cx + wf.fwd.z * cz + wf.tVec.z * dy
                ]);
            }
            const wrapGeo = makeTaperedTube(wrapPts, 0.0095 * S, 16, 6, { closed: true, profile: 'strap' });
            animGroup.add(makeMesh(`fang_leather_wrap_${idx}`, wrapGeo, matLeather));
            wrapGeo.dispose();
        }

        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const cx = Math.cos(a) * (collarFrame.r * 1.24 + 0.006 * S);
            const cz = Math.sin(a) * (collarFrame.r * 1.44 + 0.006 * S);
            const rvt = makeMesh(`fang_collar_rivet_${i + 1}`, rivetGeo, matMetal);
            rvt.position.set(
                collarFrame.pos[0] + collarFrame.side.x * cx + collarFrame.fwd.x * cz,
                collarFrame.pos[1] + collarFrame.side.y * cx + collarFrame.fwd.y * cz,
                collarFrame.pos[2] + collarFrame.side.z * cx + collarFrame.fwd.z * cz
            );
            animGroup.add(rvt);
        }
        rivetGeo.dispose();

        const corePos = [
            collarFrame.pos[0] + collarFrame.fwd.x * (collarFrame.r * 1.42 + 0.008 * S),
            collarFrame.pos[1] + collarFrame.fwd.y * (collarFrame.r * 1.42 + 0.008 * S),
            collarFrame.pos[2] + collarFrame.fwd.z * (collarFrame.r * 1.42 + 0.008 * S)
        ];
        const bezelMesh = makeMesh('fang_core_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.060 * S, 0.022 * S, 0.007 * S, 2, 2.4)), matMetal);
        bezelMesh.position.set(corePos[0], corePos[1], corePos[2] - 0.006 * S);
        animGroup.add(bezelMesh);

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, corePos, {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
        });
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
        gemGeo.scale(0.82, 1.18, 0.64);
        const gemMesh = markNamedPart(makeMesh('fang_core_gem', gemGeo, matCore, false));
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const backClaspPos = [
            collarFrame.pos[0] - collarFrame.fwd.x * (collarFrame.r * 1.38 + 0.006 * S),
            collarFrame.pos[1] - collarFrame.fwd.y * (collarFrame.r * 1.38 + 0.006 * S),
            collarFrame.pos[2] - collarFrame.fwd.z * (collarFrame.r * 1.38 + 0.006 * S)
        ];
        const claspMesh = makeMesh('fang_rear_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.3)), matMetal);
        claspMesh.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2]);
        animGroup.add(claspMesh);

        const tagAnchor = evalFangFrame(0.28);
        const tagLoopX = tagAnchor.pos[0] - (tagAnchor.r * 1.24 + 0.014 * S);
        const tagLoopY = tagAnchor.pos[1];
        const tagLoopZ = tagAnchor.pos[2] + 0.004 * S;

        const loopGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
        const loopMesh = makeMesh('fang_tag_ring', loopGeo, matMetal);
        loopMesh.position.set(tagLoopX, tagLoopY, tagLoopZ);
        loopMesh.rotation.y = Math.PI * 0.35;
        animGroup.add(loopMesh);
        loopGeo.dispose();

        const tagW = 0.056 * S;
        const tagH = 0.074 * S;
        const tagMesh = markNamedPart(makeMesh('fang_rune_tag', makeRoundedBox(tagW, tagH, 0.010 * S, 0.0035 * S, 2, 2.4), matLeather));
        tagMesh.position.set(tagLoopX - 0.018 * S, tagLoopY - tagH * 0.56, tagLoopZ + 0.006 * S);
        tagMesh.rotation.set(0.06, -0.22, -0.10);
        animGroup.add(tagMesh);

        mountSurfaceDecal('fang_tag_rune_decal', tagMesh, matTagDecal, [tagW * 0.82, tagH * 0.82], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.fangH * 0.48, 0.01 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_monster_fang_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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