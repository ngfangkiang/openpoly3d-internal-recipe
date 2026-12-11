// Asset: throw_sofa_pillow | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted plump throw pillow with lofted ear-tapered cushion body, perimeter piping welt,
// woven front ribs, button tufting, rear concealed brass zipper, seam brand tag, and corner tassels/pom-poms.

export const meta = {
    id: 'throw_sofa_pillow',
    name: 'Throw Sofa Pillow',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['soft_cushion', 'lounge_decor', 'stackable_prop'],
    sceneTags: ['pillow', 'cushion', 'sofa', 'interior', 'furniture', 'fabric', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_linen', options: ['terracotta_linen', 'sage_velvet', 'nordic_cream', 'indigo_boho'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillowShape: { type: 'select', group: 'proportion', default: 'square', options: ['square', 'lumbar', 'plump_bolster'] },
        cornerDetail: { type: 'select', group: 'structure', default: 'tassels', options: ['tassels', 'piping_only', 'pom_fringe'] },
        hasButtonTuft: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Tassel Pillow', values: { colorway: 'terracotta_linen', accentColor: '', pillowShape: 'square', cornerDetail: 'tassels', hasButtonTuft: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tailored Nordic Lumbar', values: { colorway: 'nordic_cream', accentColor: '', pillowShape: 'lumbar', cornerDetail: 'piping_only', hasButtonTuft: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Plush Sage Pom Cushion', values: { colorway: 'sage_velvet', accentColor: '', pillowShape: 'square', cornerDetail: 'pom_fringe', hasButtonTuft: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Indigo Evening Accent', values: { colorway: 'indigo_boho', accentColor: '#FF9E2C', pillowShape: 'lumbar', cornerDetail: 'tassels', hasButtonTuft: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cream Pom Bolster', values: { colorway: 'nordic_cream', accentColor: '#D4A24C', pillowShape: 'plump_bolster', cornerDetail: 'pom_fringe', hasButtonTuft: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_fabric_sofa', 'knitted_throw_blanket', 'wooden_coffee_table', 'woven_floor_pouf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_linen', 'sage_velvet', 'nordic_cream', 'indigo_boho'], 'terracotta_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillowShape = pick(options.pillowShape, ['square', 'lumbar', 'plump_bolster'], 'square');
    const cornerDetail = pick(options.cornerDetail, ['tassels', 'piping_only', 'pom_fringe'], 'tassels');
    const hasButtonTuft = options.hasButtonTuft !== undefined ? Boolean(options.hasButtonTuft) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pillowShape, cornerDetail, hasButtonTuft, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_linen: { primary: '#C66A4B', trim: '#EEDCC8', suede: '#8B5A3C', metal: '#D4A24C', thread: '#F6E7D4', glow: '#FF9E2C' },
        sage_velvet: { primary: '#5F7F6C', trim: '#DCE3D5', suede: '#4A5D52', metal: '#D4A24C', thread: '#EEF3E8', glow: '#FFE082' },
        nordic_cream: { primary: '#E8DFD1', trim: '#B98C64', suede: '#7A5B43', metal: '#C8A45D', thread: '#5C4B3B', glow: '#FFAD42' },
        indigo_boho: { primary: '#354F73', trim: '#E7C998', suede: '#5A3A22', metal: '#D4A24C', thread: '#F4DFB6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const SHAPE_DIMS = {
        square: { w: 0.46, h: 0.44, d: 0.19, tilt: -0.14 },
        lumbar: { w: 0.56, h: 0.32, d: 0.17, tilt: -0.12 },
        plump_bolster: { w: 0.54, h: 0.21, d: 0.21, tilt: 0.0 }
    };
    const sd = SHAPE_DIMS[pillowShape] || SHAPE_DIMS.square;

    const L = strictLayout({
        S,
        isBolster: pillowShape === 'plump_bolster',
        pillowW: sd.w * S,
        pillowH: sd.h * S,
        pillowD: sd.d * S,
        halfW: sd.w * 0.5 * S,
        halfH: sd.h * 0.5 * S,
        halfD: sd.d * 0.5 * S,
        rBolster: sd.h * 0.5 * S,
        leanTilt: sd.tilt,
        rPiping: 0.011 * S,
        rRib: 0.0085 * S,
        rButton: 0.024 * S,
        rBead: 0.012 * S,
        rPom: 0.019 * S,
        tasselLen: 0.072 * S,
        zipLen: sd.w * 0.52 * S,
        decalW: sd.w * 0.58 * S,
        decalH: sd.h * 0.54 * S
    });

    const fabricRough = clamp(roleProfile.roughnessLadder?.fabricOrWood, 0.80, 0.92, 0.88);
    const matFabric = makeMat('mat_pillow_fabric', 'primary_surface', {
        color: pal.primary, roughness: fabricRough, metalness: 0.0,
        microKind: 'cloth_fold', normalScale: 0.85, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_pillow_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth', normalScale: 0.70, aoMode: 'warm'
    });
    const matSuede = makeMat('mat_pillow_suede', 'secondary_trim', {
        color: pal.suede, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', normalScale: 0.65, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pillow_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShimmer = makeMat('mat_pillow_shimmer', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.42, hdrMetalness: 0.78,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPatternDecal = makeCanvasDecal('mat_pillow_pattern_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.thread;
        ctx.fillStyle = pal.thread;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.lineWidth = 4.5;
        ctx.setLineDash([12, 8]);
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.setLineDash([]);

        const cols = 4;
        const dx = (w - 64) / cols;
        const cyTop = h * 0.28;
        const cyBot = h * 0.72;
        ctx.lineWidth = 5;
        for (const cy of [cyTop, cyBot]) {
            ctx.beginPath();
            for (let i = 0; i <= cols; i++) {
                const x0 = 32 + i * dx;
                const yOff = i % 2 === 0 ? -14 : 14;
                if (i === 0) ctx.moveTo(x0, cy + yOff);
                else ctx.lineTo(x0, cy + yOff);
            }
            ctx.stroke();
        }

        ctx.lineWidth = 4;
        for (const ox of [w * 0.25, w * 0.75]) {
            ctx.beginPath();
            ctx.moveTo(ox, h * 0.5 - 24);
            ctx.lineTo(ox + 22, h * 0.5);
            ctx.lineTo(ox, h * 0.5 + 24);
            ctx.lineTo(ox - 22, h * 0.5);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(ox, h * 0.5, 5.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.84, metalness: 0.02, alphaTest: 0.25 });

    const matTagDecal = makeCanvasDecal('mat_pillow_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5EFE2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C7B5C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#4A3828';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOOM', w * 0.5, h * 0.42, w * 0.78);
        ctx.font = '600 20px sans-serif';
        ctx.fillText('HANDWOVEN', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillow_fabric) matByName.mat_pillow_fabric.color.set(p.primary);
        if (matByName.mat_pillow_trim) matByName.mat_pillow_trim.color.set(p.trim);
        if (matByName.mat_pillow_suede) matByName.mat_pillow_suede.color.set(p.suede);
        if (matByName.mat_pillow_brass) matByName.mat_pillow_brass.color.set(p.metal);
        if (matByName.mat_pillow_shimmer) {
            matByName.mat_pillow_shimmer.color.set(g);
            setDayEmissive(matByName.mat_pillow_shimmer, g, 0.12);
            setNightEmissive(matByName.mat_pillow_shimmer, g, 1.15);
        }
    });

    const evalHalfW = (t) => {
        const u = 2 * t - 1;
        return L.halfW * (0.955 + 0.060 * u * u);
    };
    const evalHalfD = (t) => {
        const s = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
        return L.halfD * (0.14 + 0.86 * Math.pow(s, 0.56));
    };
    const evalSurfZ = (nx, t) => {
        const c = Math.max(-1, Math.min(1, nx));
        const s2 = Math.max(0, 1 - c * c);
        return evalHalfD(t) * Math.sqrt(s2) * (0.28 + 0.72 * s2);
    };
    const evalBolsterR = (nx) => {
        const c = Math.max(-1, Math.min(1, nx));
        return L.rBolster * (0.88 + 0.12 * Math.sqrt(Math.max(0, 1 - 0.85 * c * c)));
    };

    const pillowGroup = makeGroup('pillow_body_group');
    pillowGroup.position.set(0, L.isBolster ? L.rBolster : L.halfH, 0);
    pillowGroup.rotation.x = L.leanTilt;
    animGroup.add(pillowGroup);

    const buildTassel = (tag, anchorPos, dirVec) => {
        const g = makeGroup(`pillow_tassel_${tag}`);
        g.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        const vDir = new THREE.Vector3(dirVec[0], dirVec[1], dirVec[2]).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), vDir);
        g.quaternion.copy(q);
        g.rotation.z += (rand() - 0.5) * 0.08;
        g.rotation.x += (rand() - 0.5) * 0.08;

        const loopPts = [
            [0, 0.016 * S, 0],
            [0.005 * S, 0.004 * S, 0],
            [0, -0.014 * S, 0]
        ];
        const cord = makeMesh(`pillow_tassel_cord_${tag}`, makeTaperedTube(loopPts, 0.0045 * S, lodSeg(6, 4), lodSeg(6, 5)), matTrim);
        const beadGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rBead * 0.72, -0.009 * S], [L.rBead, 0],
            [L.rBead * 0.72, 0.009 * S], [0, 0.010 * S]
        ], lodSeg(10, 8));
        const bead = makeMesh(`pillow_tassel_bead_${tag}`, beadGeo, matBrass);
        bead.position.set(0, -0.016 * S, 0);

        const skirtGeo = makeLatheProfile([
            [0, 0], [L.rBead * 0.78, 0], [L.rBead * 1.15, -L.tasselLen * 0.35],
            [L.rBead * 1.55, -L.tasselLen * 0.85], [L.rBead * 1.38, -L.tasselLen], [0, -L.tasselLen]
        ], lodSeg(12, 8));
        const skirt = markNamedPart(makeMesh(`pillow_tassel_skirt_${tag}`, skirtGeo, matTrim));
        skirt.position.set(0, -0.022 * S, 0);

        const wrapGeo = makeLatheProfile([
            [0, -0.005 * S], [L.rBead * 1.08, -0.005 * S], [L.rBead * 1.12, 0],
            [L.rBead * 1.08, 0.005 * S], [0, 0.005 * S]
        ], lodSeg(10, 8));
        const wrap = makeMesh(`pillow_tassel_wrap_${tag}`, wrapGeo, matSuede);
        wrap.position.set(0, -0.030 * S, 0);

        beadGeo.dispose(); skirtGeo.dispose(); wrapGeo.dispose();
        g.add(cord, bead, skirt, wrap);
        return g;
    };

    const buildButtonAssembly = (tag, pos, faceDir) => {
        const g = makeGroup(`pillow_tuft_${tag}`);
        g.position.set(pos[0], pos[1], pos[2]);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(faceDir[0], faceDir[1], faceDir[2]).normalize());
        g.quaternion.copy(q);

        const collarGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rButton * 1.38, -0.008 * S], [L.rButton * 1.48, 0.002 * S],
            [L.rButton * 1.05, 0.006 * S], [0, 0.004 * S]
        ], lodSeg(14, 10));
        const collar = makeMesh(`pillow_tuft_collar_${tag}`, collarGeo, matSuede);

        const rimGeo = makeLatheProfile([
            [0, 0.001 * S], [L.rButton * 1.10, 0.002 * S], [L.rButton * 1.12, 0.009 * S],
            [L.rButton * 0.92, 0.012 * S], [0, 0.011 * S]
        ], lodSeg(14, 10));
        const rim = makeMesh(`pillow_tuft_rim_${tag}`, rimGeo, matBrass);

        const capGeo = makeLatheProfile([
            [0, 0.006 * S], [L.rButton * 0.96, 0.007 * S], [L.rButton * 0.88, 0.016 * S],
            [L.rButton * 0.48, 0.021 * S], [0, 0.022 * S]
        ], lodSeg(14, 10));
        const cap = markNamedPart(makeMesh(`pillow_tuft_cap_${tag}`, capGeo, matTrim));

        collarGeo.dispose(); rimGeo.dispose(); capGeo.dispose();
        g.add(collar, rim, cap);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang), s = Math.sin(ang);
            const r0 = L.rButton * 0.85, r1 = L.rButton * 2.55;
            const creasePts = [
                [c * r0, -0.002 * S, s * r0],
                [c * (r0 + r1) * 0.5, -0.003 * S, s * (r0 + r1) * 0.5],
                [c * r1, -0.011 * S, s * r1]
            ];
            const crease = makeMesh(`pillow_tuft_crease_${tag}_${k}`, makeTaperedTube(creasePts, [0.0048 * S, 0.0036 * S, 0.0015 * S], lodSeg(6, 4), lodSeg(6, 5)), matSuede);
            g.add(crease);
        }
        return g;
    };

    const buildZipperAssembly = (yPos, zPos) => {
        const zGroup = makeGroup('pillow_zipper_group');
        zGroup.position.set(0, yPos, zPos);

        const weltTop = markNamedPart(makeMesh('pillow_zip_welt_top', makeRoundedBox(L.zipLen + 0.02 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4), matFabric));
        weltTop.position.set(0, 0.007 * S, 0.002 * S);
        const weltBot = makeMesh('pillow_zip_welt_bot', makeRoundedBox(L.zipLen + 0.02 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4), matFabric);
        weltBot.position.set(0, -0.007 * S, 0.002 * S);
        const track = makeMesh('pillow_zip_track', makeRoundedBox(L.zipLen, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5), matSuede);
        track.position.set(0, 0, -0.002 * S);

        const sliderX = L.zipLen * 0.36;
        const slider = markNamedPart(makeMesh('pillow_zip_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.5)), matBrass));
        slider.position.set(sliderX, 0, -0.007 * S);
        const pullTab = makeMesh('pillow_zip_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.009 * S, 0.004 * S, 0.002 * S, 1, 2.5)), matBrass);
        pullTab.position.set(sliderX - 0.016 * S, -0.005 * S, -0.011 * S);
        pullTab.rotation.set(0.18, 0.10, 0.22);

        zGroup.add(weltTop, weltBot, track, slider, pullTab);
        return zGroup;
    };

    const buildSeamTag = (xPos, yPos, zPos) => {
        const tagGroup = makeGroup('pillow_seam_tag_group');
        tagGroup.position.set(xPos, yPos, zPos);
        tagGroup.rotation.set(0.05, -0.28, -0.10);

        const tagMesh = markNamedPart(makeMesh('pillow_seam_tag', makeRoundedBox(0.044 * S, 0.026 * S, 0.005 * S, 0.002 * S, 1, 2.5), matTrim));
        tagMesh.position.set(0.014 * S, 0, 0);
        tagGroup.add(tagMesh);
        mountSurfaceDecal('pillow_tag_decal', tagMesh, matTagDecal, [0.036 * S, 0.020 * S], { face: '+z', surfaceOffset: 0.003 * S });
        return tagGroup;
    };

    let pillowBodyMesh = null;

    if (!L.isBolster) {
        const profilePts = [];
        const profSeg = lodSeg(24, 16);
        for (let i = 0; i < profSeg; i++) {
            const ang = (i / profSeg) * Math.PI * 2;
            const cx = Math.cos(ang);
            const sy = Math.sin(ang);
            profilePts.push([cx, sy * (0.28 + 0.72 * sy * sy)]);
        }

        const tSteps = [0.0, 0.08, 0.22, 0.50, 0.78, 0.92, 1.0];
        const pathPts = tSteps.map((t) => [0, (t - 0.5) * L.pillowH, 0]);
        const stations = tSteps.map((t) => ({
            t,
            profile: profilePts,
            scaleX: evalHalfW(t),
            scaleY: evalHalfD(t)
        }));

        const bodyGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: lodSeg(22, 14),
            radialSeg: profSeg,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothStep: true,
            smoothCapNormals: true
        });
        pillowBodyMesh = markNamedPart(makeMesh('pillow_body', bodyGeo, matFabric));
        pillowGroup.add(pillowBodyMesh);

        // Perimeter corded piping welt loop hugging the exact lofted silhouette
        const pipingPts = [];
        const edgeN = 8;
        for (let i = 0; i < edgeN; i++) {
            const f = i / edgeN;
            const x = -evalHalfW(1) + f * 2 * evalHalfW(1);
            pipingPts.push([x, L.halfH - 0.002 * S, 0]);
        }
        for (let i = 0; i < edgeN; i++) {
            const t = 1 - i / edgeN;
            pipingPts.push([evalHalfW(t) - 0.002 * S, (t - 0.5) * L.pillowH, 0]);
        }
        for (let i = 0; i < edgeN; i++) {
            const f = i / edgeN;
            const x = evalHalfW(0) - f * 2 * evalHalfW(0);
            pipingPts.push([x, -L.halfH + 0.002 * S, 0]);
        }
        for (let i = 0; i < edgeN; i++) {
            const t = i / edgeN;
            pipingPts.push([-evalHalfW(t) + 0.002 * S, (t - 0.5) * L.pillowH, 0]);
        }
        const pipingLoop = markNamedPart(makeMesh('pillow_piping_loop', makeTaperedTube(pipingPts, L.rPiping, lodSeg(48, 32), lodSeg(8, 6), { closed: true }), matTrim));
        pillowGroup.add(pipingLoop);

        // Secondary twin stitch welts inset on front & back upper/lower margins
        for (const zSign of [1, -1]) {
            const zTag = zSign > 0 ? 'f' : 'b';
            for (const [idx, tVal] of [0.18, 0.82].entries()) {
                const hw = evalHalfW(tVal);
                const y = (tVal - 0.5) * L.pillowH;
                const ribPts = [];
                for (let k = 0; k <= 10; k++) {
                    const nx = -0.88 + (k / 10) * 1.76;
                    ribPts.push([nx * hw, y, zSign * (evalSurfZ(nx, tVal) - 0.001 * S)]);
                }
                const rib = makeMesh(`pillow_welt_rib_${zTag}_${idx}`, makeTaperedTube(ribPts, L.rRib * (zSign > 0 ? 1.0 : 0.8), lodSeg(16, 10), lodSeg(7, 5)), zSign > 0 ? matTrim : matSuede);
                pillowGroup.add(rib);
            }
        }

        // Front sculpted vertical woven accent stripes flanking the centerpiece
        for (const [idx, nxVal] of [-0.52, -0.36, 0.36, 0.52].entries()) {
            const stripePts = [];
            for (let k = 0; k <= 10; k++) {
                const t = 0.14 + (k / 10) * 0.72;
                const y = (t - 0.5) * L.pillowH;
                const hw = evalHalfW(t);
                stripePts.push([nxVal * hw, y, evalSurfZ(nxVal, t) - 0.0015 * S]);
            }
            const stripeMat = idx % 2 === 0 ? matTrim : matSuede;
            const stripe = makeMesh(`pillow_woven_stripe_${idx}`, makeTaperedTube(stripePts, L.rRib * 0.82, lodSeg(14, 10), lodSeg(6, 5)), stripeMat);
            pillowGroup.add(stripe);
        }

        // Front decorative stitched tapestry pattern decal conformed to pillow face
        mountSurfaceDecal('pillow_pattern_decal_f', pillowBodyMesh, matPatternDecal, [L.decalW, L.decalH], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: pillowGroup
        });

        // Localized metallic-thread embroidery medallion on upper-front (nightMode accent <= 5% area)
        const embT = hasButtonTuft ? 0.72 : 0.50;
        const embY = (embT - 0.5) * L.pillowH;
        const embZ = evalSurfZ(0, embT) - 0.002 * S;
        const embRingGeo = makeLatheProfile([
            [0, -0.004 * S], [0.022 * S, -0.003 * S], [0.024 * S, 0.003 * S],
            [0.016 * S, 0.005 * S], [0, 0.004 * S]
        ], lodSeg(12, 8));
        const embRing = makeMesh('pillow_emblem_ring', embRingGeo, matBrass);
        embRing.rotation.x = Math.PI * 0.5;
        embRing.position.set(0, embY, embZ);
        const embCore = markNamedPart(makeMesh('pillow_emblem_core', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matShimmer));
        embCore.rotation.z = Math.PI * 0.25;
        embCore.position.set(0, embY, embZ + 0.0035 * S);
        embRingGeo.dispose();
        pillowGroup.add(embRing, embCore);

        // Optional front & back center button tuft
        if (hasButtonTuft) {
            const zMid = evalSurfZ(0, 0.5) - 0.006 * S;
            pillowGroup.add(buildButtonAssembly('front', [0, 0, zMid], [0, 0, 1]));
            pillowGroup.add(buildButtonAssembly('back', [0, 0, -zMid], [0, 0, -1]));
        }

        // Rear concealed brass zipper along lower-back seam (back_34 detail)
        const zipT = 0.26;
        const zipY = (zipT - 0.5) * L.pillowH;
        const zipZ = -evalSurfZ(0, zipT) + 0.005 * S;
        pillowGroup.add(buildZipperAssembly(zipY, zipZ));

        // Woven artisan seam tag tucked into lower-right edge
        pillowGroup.add(buildSeamTag(evalHalfW(0.24) - 0.006 * S, (0.24 - 0.5) * L.pillowH, -0.004 * S));

        // Corner / edge structural details (tassels | pom_fringe | piping_only)
        const cornerSpecs = [
            { tag: 'tl', sx: 1, sy: 1, t: 0.99 },
            { tag: 'tr', sx: -1, sy: 1, t: 0.99 },
            { tag: 'bl', sx: 1, sy: -1, t: 0.01 },
            { tag: 'br', sx: -1, sy: -1, t: 0.01 }
        ];

        if (cornerDetail === 'tassels') {
            for (const c of cornerSpecs) {
                const ax = c.sx * (evalHalfW(c.t) - 0.005 * S);
                const ay = c.sy * (L.halfH - 0.005 * S);
                const dx = c.sx * 0.55;
                const dy = c.sy > 0 ? -0.78 : -0.92;
                pillowGroup.add(buildTassel(c.tag, [ax, ay, 0], [dx, dy, 0.06]));
            }
        } else if (cornerDetail === 'pom_fringe') {
            const pomGeo = makeSmoothBlob(L.rPom, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.6, seed: 42 });
            const collarGeo = makeLatheProfile([[0, -0.006 * S], [0.006 * S, -0.005 * S], [0.006 * S, 0.008 * S], [0, 0.009 * S]], 6);
            const pomCount = pillowShape === 'lumbar' ? 4 : 5;
            for (const sx of [-1, 1]) {
                const sideTag = sx > 0 ? 'l' : 'r';
                for (let i = 0; i < pomCount; i++) {
                    const t = 0.14 + (i / (pomCount - 1)) * 0.72;
                    const px = sx * (evalHalfW(t) + L.rPom * 0.62);
                    const py = (t - 0.5) * L.pillowH;
                    const pom = makeMesh(`pillow_pom_${sideTag}_${i}`, pomGeo, i % 2 === 0 ? matTrim : matSuede);
                    pom.position.set(px, py, 0);
                    const col = makeMesh(`pillow_pom_link_${sideTag}_${i}`, collarGeo, matTrim);
                    col.rotation.z = Math.PI * 0.5;
                    col.position.set(sx * (evalHalfW(t) + 0.002 * S), py, 0);
                    pillowGroup.add(pom, col);
                }
            }
            pomGeo.dispose(); collarGeo.dispose();
        } else {
            // Tailored suede corner gusset tabs + brass rivets for piping_only
            const studGeo = makeLatheProfile([[0, -0.004 * S], [0.0075 * S, -0.003 * S], [0.0075 * S, 0.003 * S], [0, 0.005 * S]], 8);
            for (const c of cornerSpecs) {
                const tx = c.sx * (evalHalfW(c.t) - 0.022 * S);
                const ty = c.sy * (L.halfH - 0.022 * S);
                const tz = evalSurfZ(0.84, c.t > 0.5 ? 0.90 : 0.10) + 0.003 * S;
                const tab = makeMesh(`pillow_corner_tab_${c.tag}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.012 * S, 0.005 * S, 2, 2.4), matSuede);
                tab.position.set(tx, ty, 0);
                tab.rotation.z = c.sx * c.sy * 0.18;
                const stud = makeMesh(`pillow_corner_stud_${c.tag}`, studGeo, matBrass);
                stud.rotation.x = Math.PI * 0.5;
                stud.position.set(tx, ty, tz);
                pillowGroup.add(tab, stud);
            }
            studGeo.dispose();
        }
    } else {
        // Plump cylindrical bolster cushion sculpted along X-axis via closed watertight makeLatheProfile
        const lathePts = [[0, -L.halfW]];
        const bSeg = 14;
        for (let i = 0; i <= bSeg; i++) {
            const f = i / bSeg;
            const nx = -1 + f * 2;
            const yLocal = nx * L.halfW;
            const endBlend = Math.min(1, Math.sin(f * Math.PI) * 3.8);
            const r = evalBolsterR(nx) * (0.22 + 0.78 * Math.pow(Math.max(0, endBlend), 0.35));
            lathePts.push([r, yLocal]);
        }
        lathePts.push([0, L.halfW]);

        const bolsterGeo = makeLatheProfile(lathePts, lodSeg(24, 16));
        bolsterGeo.rotateZ(-Math.PI * 0.5);
        pillowBodyMesh = markNamedPart(makeMesh('pillow_body', bolsterGeo, matFabric));
        pillowGroup.add(pillowBodyMesh);

        // Corded piping rings at both bolster ends
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ringX = sx * (L.halfW * 0.86);
            const ringR = evalBolsterR(0.86) * 0.97;
            const ringPts = [];
            const rN = lodSeg(20, 14);
            for (let i = 0; i < rN; i++) {
                const a = (i / rN) * Math.PI * 2;
                ringPts.push([ringX, Math.cos(a) * ringR, Math.sin(a) * ringR]);
            }
            const ring = markNamedPart(makeMesh(`pillow_bolster_piping_${tag}`, makeTaperedTube(ringPts, L.rPiping, lodSeg(24, 16), lodSeg(8, 6), { closed: true }), matTrim));
            pillowGroup.add(ring);

            // Gathered radial pleats on each bolster end-cap
            for (let k = 0; k < 6; k++) {
                const a = (k / 6) * Math.PI * 2;
                const c = Math.cos(a), s = Math.sin(a);
                const pPts = [
                    [sx * (L.halfW - 0.004 * S), c * 0.018 * S, s * 0.018 * S],
                    [sx * (L.halfW * 0.95), c * ringR * 0.56, s * ringR * 0.56],
                    [ringX, c * ringR * 0.95, s * ringR * 0.95]
                ];
                const pleat = makeMesh(`pillow_bolster_pleat_${tag}_${k}`, makeTaperedTube(pPts, [0.004 * S, 0.005 * S, 0.003 * S], lodSeg(6, 4), lodSeg(6, 5)), matSuede);
                pillowGroup.add(pleat);
            }

            if (hasButtonTuft) {
                pillowGroup.add(buildButtonAssembly(`end_${tag}`, [sx * (L.halfW - 0.008 * S), 0, 0], [sx, 0, 0]));
            }
        }

        // Circumferential woven decorative bands wrapping the bolster
        for (const [idx, nxVal] of [-0.52, -0.34, 0.34, 0.52].entries()) {
            const bx = nxVal * L.halfW;
            const br = evalBolsterR(nxVal) + 0.001 * S;
            const bPts = [];
            for (let k = 0; k < 20; k++) {
                const a = (k / 20) * Math.PI * 2;
                bPts.push([bx, Math.cos(a) * br, Math.sin(a) * br]);
            }
            const band = makeMesh(`pillow_bolster_band_${idx}`, makeTaperedTube(bPts, L.rRib * 0.9, lodSeg(24, 16), lodSeg(6, 5), { closed: true }), idx % 2 === 0 ? matTrim : matSuede);
            pillowGroup.add(band);
        }

        mountSurfaceDecal('pillow_pattern_decal_f', pillowBodyMesh, matPatternDecal, [L.decalW * 0.85, L.rBolster * 1.15], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: pillowGroup
        });

        // Front localized metallic embroidery medallion
        const embRingGeo = makeLatheProfile([
            [0, -0.004 * S], [0.020 * S, -0.003 * S], [0.022 * S, 0.003 * S],
            [0.015 * S, 0.005 * S], [0, 0.004 * S]
        ], lodSeg(12, 8));
        const embRing = makeMesh('pillow_emblem_ring', embRingGeo, matBrass);
        embRing.rotation.x = Math.PI * 0.5;
        embRing.position.set(0, 0, L.rBolster - 0.002 * S);
        const embCore = markNamedPart(makeMesh('pillow_emblem_core', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matShimmer));
        embCore.rotation.z = Math.PI * 0.25;
        embCore.position.set(0, 0, L.rBolster + 0.0015 * S);
        embRingGeo.dispose();
        pillowGroup.add(embRing, embCore);

        // Rear concealed brass zipper & seam tag
        pillowGroup.add(buildZipperAssembly(-L.rBolster * 0.28, -L.rBolster * 0.92));
        pillowGroup.add(buildSeamTag(L.halfW * 0.84, -L.rBolster * 0.25, -L.rBolster * 0.78));

        if (cornerDetail === 'tassels') {
            for (const sx of [-1, 1]) {
                const tag = sx > 0 ? 'l' : 'r';
                pillowGroup.add(buildTassel(`bolster_${tag}`, [sx * (L.halfW + 0.002 * S), -0.006 * S, 0], [sx * 0.65, -0.76, 0.05]));
            }
        } else if (cornerDetail === 'pom_fringe') {
            const pomGeo = makeSmoothBlob(L.rPom * 0.85, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.6, seed: 73 });
            const ringR = evalBolsterR(0.86) * 0.98 + L.rPom * 0.48;
            for (const sx of [-1, 1]) {
                const tag = sx > 0 ? 'l' : 'r';
                for (let k = 0; k < 6; k++) {
                    const a = (k / 6) * Math.PI * 2;
                    const pom = makeMesh(`pillow_bolster_pom_${tag}_${k}`, pomGeo, k % 2 === 0 ? matTrim : matSuede);
                    pom.position.set(sx * (L.halfW * 0.86), Math.cos(a) * ringR, Math.sin(a) * ringR);
                    pillowGroup.add(pom);
                }
            }
            pomGeo.dispose();
        }
    }

    addSocket('top_stack', animGroup, [0, L.isBolster ? L.pillowH : L.pillowH * 0.98, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_pillow_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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